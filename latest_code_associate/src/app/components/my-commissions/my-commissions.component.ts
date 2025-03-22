import { Component, OnInit } from '@angular/core';
import { RsbService } from 'src/app/service/rsb.service';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-my-commissions',
  templateUrl: './my-commissions.component.html',
  styleUrls: ['./my-commissions.component.css']
})
export class MyCommissionsComponent implements OnInit {
  isMobileLayout:boolean=false;
  commisions:Array<any> = [];
  constructor(
    private rsbService: RsbService,
    private toast: ToastrService
  ) { }

  ngOnInit(): void {
    this.isMobileLayout = window.innerWidth <= 1024;
    window.onresize = () => this.isMobileLayout = window.innerWidth <= 1024;
    this.getAllComissionsOfUser();
  }


  getAllComissionsOfUser() {
    this.rsbService.getAllCommisions().subscribe(
      (rsp) => {
        if (rsp.statusCode === 0) {
          this.commisions = rsp.contents;
        } else {
          this.toast.error('something went wrong on server');
        }
      },
      (error) => {
       this.toast.error('something went wrong on server')
      }
    );
  }

}
