import { Component, ElementRef, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { RsbLookupModel } from 'src/app/common/model/rsb-lookup.model';
import { RsbService } from 'src/app/service/rsb.service';
import * as d3 from 'd3';
import { title } from 'process';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute } from '@angular/router';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';



@Component({
  selector: 'app-my-team',
  templateUrl: './my-team.component.html',
  styleUrls: ['./my-team.component.css']
})
export class MyTeamComponent implements OnInit {
  status: number = 0;
  p: number = 1;
  itemsPerPage: number = 5;
  searchText: string = '';
  getMyTeamMembers: Array<any> = [];
  filteredMembers: Array<any> = [];
  isMobileLayout: boolean = false;
  getPlanId: boolean = false;
  totalPages: number;
  totalPagesArray: number[] = [];
  mobileError: string | null = null;




  member = {
    associateId: this.lookupModel.getLoggedUser().associateId,
    name: '',
    mobileNumber: ''
  };

  constructor(
    private rsbService: RsbService,
    private lookupModel: RsbLookupModel,
    private el: ElementRef,
    private toastrService: ToastrService,
    private route: ActivatedRoute

  ) { }

  ngOnInit(): void {
    this.isMobileLayout = window.innerWidth <= 1024;
    window.onresize = () => this.isMobileLayout = window.innerWidth <= 1024;
    this.getTeamMembers();
    this.getPlanId = this.lookupModel.getLoggedUser()?.personalDetails?.planId;


  }
  validateMobileNumber() {
    const mobileNumber = this.member.mobileNumber;
    if (mobileNumber && mobileNumber.length !== 10) {
      this.mobileError = 'Mobile number must be exactly 10 digits.';
    } else {
      this.mobileError = null; // Clear error if valid
    }
  }
  exportToExcel() {
    const filteredTeamData = this.getMyTeamMembers.filter(item => item.personalDetails);
    const teamData = filteredTeamData.map(item => {
      return {
        firstName: item.personalDetails.firstName,
        email: item.personalDetails.email,
        mobileNumber: item.personalDetails.mobile,
        city: item.personalDetails.city,
        Date: item.personalDetails.createdAt,
      };
    });
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(teamData);
    const workbook: XLSX.WorkBook = {
      Sheets: { 'Table Data': worksheet },
      SheetNames: ['Table Data'],
    };
    const excelBuffer: any = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array',
    });
    const fileName = 'Team-data.xlsx';
    const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(blob, fileName);
  }
  calculateTotalPages() {
    this.totalPages = Math.ceil(this.filteredMembers.length / this.itemsPerPage);
    this.totalPagesArray = Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goToPage(page: number) {
    this.p = +page; // Update the current page
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.rsbService.isMobileExist(this.member).subscribe((rsp) => {
        if (rsp.statusCode === 0) {
          this.rsbService.myTeamMembers(this.member).subscribe(
            (rsp) => {
              this.getTeamMembers();
              form.reset();
            },
            (error) => {
              console.error('Error adding member:', error);
            }
          );
          this.toastrService.success('Customer has been created successfully.', 'Success');


        }
        else if (rsp.statusCode === 3) {
          this.toastrService.error('Mobile number already exists.', 'Error');


        }
        else {
          this.toastrService.error('Something went wrong .', 'Error');


        }
      })

    }
  }

  getTeamMembers() {
    this.rsbService.getTeamMembers({}).subscribe(
      (rsp) => {
        if (rsp.statusCode === 0) {
          this.getMyTeamMembers = rsp.contents;
          this.applyFilter();
        } else {
        }
      },
      (error) => {
        console.error('Error fetching team members:', error);
      }
    );
  }

  applyFilter() {
    if (!this.searchText) {
      this.filteredMembers = this.getMyTeamMembers;
    } else {
      const lowercasedSearchText = this.searchText.toLowerCase();
      this.filteredMembers = this.getMyTeamMembers.filter(member =>
        (member.personalDetails.firstName?.toLowerCase().includes(lowercasedSearchText)) ||
        (member.personalDetails.mobile?.toLowerCase().includes(lowercasedSearchText)) ||
        (member.personalDetails.email?.toLowerCase().includes(lowercasedSearchText)) ||
        (member.city?.toLowerCase().includes(lowercasedSearchText))
      );
    }
    this.calculateTotalPages()
  }
  onSearchChange() {
    this.applyFilter();
  }
}