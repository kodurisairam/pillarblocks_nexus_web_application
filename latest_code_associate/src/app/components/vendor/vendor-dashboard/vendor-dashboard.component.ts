import { Component, OnInit, Renderer2, OnDestroy, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { RsbLookupModel } from 'src/app/common/model/rsb-lookup.model';
import { RsbService } from 'src/app/service/rsb.service';
import { Observable, timer } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BehaviorSubject, interval, Subscription } from 'rxjs';
// import { tns } from 'tiny-slider/src/tiny-slider';

import Swal from 'sweetalert2';
import { IncompleteProfilePopupAlertComponent } from '../../incomplete-profile-popup-alert/incomplete-profile-popup-alert.component';
import { HttpClient, JsonpInterceptor } from '@angular/common/http';
import { map } from 'rxjs/operators';

declare var jQuery: any;
@Component({
  selector: 'app-vendor-dashboard',
  templateUrl: './vendor-dashboard.component.html',
  styleUrls: ['./vendor-dashboard.component.css']
})
export class VendorDashboardComponent implements OnInit,OnDestroy {
  renewalDate:string;
  selectedModule: string = 'properties';
  // properties: any[] = [];

  moduleList: Array<any> = [];
  isMobileLayout:boolean=false;
  getMylead: any;
  getMyViewLead: any;
  leadsCount:any;
  getMyLeadsData: boolean = true;
  isviewLeads: boolean = false;
  countData:Array<any>;
  isNavOpen = false;
  navSideBar:boolean=false;
  isUserMobile:any;
  assMobile:boolean=false;
  bottomNav:boolean=true;
  isEmiOption:boolean=true;
  private intervalId: any;

  lastLoginDate:any;
count=0;
  // selectedModuleInTable:any;
  
  selectedLeadType: string = 'leads'; 
  tableRecords:any;
  
  // private subscription!: Subscription;
  // private timerSubscription!: Subscription;
  // isEmergencyContactEmpty = false;


  constructor(
    private rsbService: RsbService,
    private rsbLookup: RsbLookupModel,
    private route: Router,
    private renderer: Renderer2,
    private http:HttpClient

  ) {}
  Postproperty(route: any) {
    this.route.navigate([route]);
  }
  Applyloan(route: any) {
    this.route.navigate([route]);
  }

  ngOnInit(): void {
    let dateString = this.rsbLookup.getLoggedUser()?.personalDetails?.profileExpiryStringDate? this.rsbLookup.getLoggedUser()?.personalDetails?.profileExpiryStringDate: 'N/A';
    if(dateString != 'N/A') {
    const date  = new Date(dateString) ;
    let day = date.getDate();
    let month = date.toLocaleString('default',{month:'long'})
    let year = date.getFullYear();
    this.renewalDate = month +' ' + day +' ' + year
    // alert(this.renewalDate);
    }
    this.isMobileLayout = window.innerWidth <= 1024;
    window.onresize = () => this.isMobileLayout = window.innerWidth <= 1024;
    console.log("my lead")
    console.log(JSON.stringify(this.getMylead))
    console.log(this.rsbLookup.getLoggedUser())
    this.isUserMobile=this.rsbLookup.getLoggedUser()?.personalDetails?.mobile;
    if(this.isUserMobile.toString() === "6301164780"){
      this.assMobile=true;
    }
   this.getDashboardCount()
     this.loadModuleList();

    setTimeout((obj) => {
      this.getMyleads();
    }, 1000)
    this.callApiBasedOnSelection();
    this.lastLoginDate=this.rsbLookup.getLoggedUser().lastLoginDetails?this.rsbLookup.getLoggedUser().lastLoginDetails.createdAt:"";
     
    // this.rsbService.getAssociateProfileInfo().subscribe((rsp) => {

    //   const personalInfo = rsp.contents[0];
    //   const AssProfileInfo = personalInfo.personalDetails;
    //   if (!AssProfileInfo.firstName || !AssProfileInfo.lastName
    //     || !AssProfileInfo.email || !AssProfileInfo.mobile || !AssProfileInfo.bloodGroup
    //     || !AssProfileInfo.emergencyContactNumber || !AssProfileInfo.profilePic
    //     || !AssProfileInfo.experience
    //     || !AssProfileInfo.qualification || !AssProfileInfo.rera
    //   ) {
    //     this.startInterval();

    //   }
    // })
    // this.rsbService.onNewProperty((property) => {
    //   alert("propertyIo"+JSON.stringify(property))
    //   this.properties.push(property);
    // });
    
    this.rsbService.bottomNavOpen$.subscribe((message: string) => {
      if (message === 'openBottomNav') {
        this.bottomNav = true
      }
    })
    this.getPageNumbers();
    this.startAutoSlide();

    
    //this.getMyViewLeads();
  }
  images: string[] = [
    'assets/img/bank1.png',
    'assets/img/bank2.png',
    'assets/img/bank1.png',
  ];
  
  private currentIndex = new BehaviorSubject<number>(0);
  currentIndex$ = this.currentIndex.asObservable();

  private autoSlideSubscription: Subscription;
  private restartAutoSlideSubscription: Subscription;


 
  startAutoSlide() {
    this.stopAutoSlide(); // Ensure previous auto-slide is cleared
    this.autoSlideSubscription = interval(3000).subscribe(() => this.nextSlide(false));
  }

  stopAutoSlide() {
    if (this.autoSlideSubscription) {
      this.autoSlideSubscription.unsubscribe();
    }
  }

  restartAutoSlide() {
    this.stopAutoSlide(); // Pause current auto-slide
    if (this.restartAutoSlideSubscription) {
      this.restartAutoSlideSubscription.unsubscribe();
    }

    // Restart auto-slide after 5 seconds
    this.restartAutoSlideSubscription = timer(2000).subscribe(() => this.startAutoSlide());
  }

  nextSlide(manual = true) {
    let nextIndex = (this.currentIndex.value + 1) % this.images.length;
    this.currentIndex.next(nextIndex);
    if (manual) this.restartAutoSlide(); // Restart auto-slide only if manually clicked
  }

  prevSlide() {
    let prevIndex = (this.currentIndex.value - 1 + this.images.length) % this.images.length;
    this.currentIndex.next(prevIndex);
    this.restartAutoSlide(); // Restart auto-slide after manual interaction
  }


  //  ngOnDestroy(): void {
  //   this.clearInterval();
  // }

  // startInterval() {
  //   this.intervalId = setInterval(() => {      
  //     const modelRef = this.modalService.open(IncompleteProfilePopupAlertComponent, { size: 'lg', });
  //   }, 6000);
  // }

  // clearInterval() {
  //   if (this.intervalId) {
  //     clearInterval(this.intervalId);
  //   }
  // }
 
  // ngOnDestroy(): void {
  //   // Unsubscribe from subscriptions
  //   if (this.subscription) {
  //     this.subscription.unsubscribe();
  //   }
  //   if (this.timerSubscription) {
  //     this.timerSubscription.unsubscribe();
  //   }
  // }
 

  // getMyleads() {
  //   this.rsbService.myLeads().subscribe((rsp) => {
  //     this.getMylead = rsp.contents;


  //   })

  // }

  // ngAfterViewInit() {
  //   (function($) {
  //     alert("getting");
  //     var $main_nav = $('#main-nav');
  //     var $toggle = $('.toggle');
  
  //     var defaultData = {
  //       maxWidth: false,
  //       customToggle: $toggle,
  //       levelTitles: true,
  //       insertClose: !0,
  //       closeLevels: false
  //     };
  
  //     // add new items to original nav
  //     $main_nav.find('li.add').children('a').on('click', function() {
  //       var $this = $(this);
  //       var $li = $this.parent();
  //       var items = eval('(' + $this.attr('data-add') + ')');
  
  //       $li.before('<li class="new"><a>'+items[0]+'</a></li>');
  
  //       items.shift();
  
  //       if (!items.length) {
  //         $li.remove();
  //       }
  //       else {
  //         $this.attr('data-add', JSON.stringify(items));
  //       }
  
  //       Nav.update(true);
  //     });
  
  //     // call our plugin
  //     var Nav = $main_nav.hcOffcanvasNav(defaultData);
  
  //     // demo settings update
  
  //     const update = (settings) => {
  //       if (Nav.isOpen()) {
  //         Nav.on('close.once', function() {
  //           Nav.update(settings);
  //           Nav.open();
  //         });
  
  //         Nav.close();
  //       }
  //       else {
  //         Nav.update(settings);
  //       }
  //     };
  
  //     $('.actions').find('a').on('click', function(e) {
  //       e.preventDefault();
  
  //       var $this = $(this).addClass('active');
  //       var $siblings = $this.parent().siblings().children('a').removeClass('active');
  //       var settings = eval('(' + $this.data('demo') + ')');
  
  //       update(settings);
  //     });
  
  //     $('.actions').find('input').on('change', function() {
  //       var $this = $(this);
  //       var settings = eval('(' + $this.data('demo') + ')');
  
  //       if ($this.is(':checked')) {
  //         update(settings);
  //       }
  //       else {
  //         var removeData = {};
  //         $.each(settings, function(index, value) {
  //           removeData[index] = false;
  //         });
  
  //         update(removeData);
  //       }
  //     });
  //   })(jQuery);
  // }
 
  getMyleads() {
   // alert("my leads"+this.moduleList.length);
    const selectedMainModuleId: Array<any> = this.moduleList.filter((obj) => {
     // alert(obj.selected);
      return obj.selected && obj.selected === true;
    })
    console.log("selectedMain moduleee is",selectedMainModuleId[0]);

    if (!selectedMainModuleId[0].moduleName.toUpperCase().includes('PG')) {
      this.rsbService.myLeads({ "mainModuleId": selectedMainModuleId && selectedMainModuleId.length ? selectedMainModuleId[0].mainModuleId : '' }).subscribe((rsp) => {
        if (rsp.statusCode === 0 && rsp.contents) {
          this.getMylead = rsp.contents;
        } else {
          this.getMylead = []
        }
      })
    } else {
      this.rsbService.myLeadsForPg({ "mainModuleId": selectedMainModuleId && selectedMainModuleId.length ? selectedMainModuleId[0].mainModuleId : '' }).subscribe((rsp) => {
        if (rsp.statusCode === 0 && rsp.contents) {
          this.getMylead = rsp.contents;
        } else {
          this.getMylead = []
        }
      }, (err) => {
        this.getMylead = []
      })
    }

  }
  navigateToLoan(){
    this.route.navigate(['/Nexus-Ad-Ons/loans'])
  }
  navigateToProjectFinance(){
    this.route.navigate(['/Nexus-Ad-Ons/projectFinance'])
  }
  navigateToCreditScore(){
    this.route.navigate(['/Nexus-Ad-Ons/cibil'])
  }
  navigateToCreditCard(){
    this.route.navigate(['/Nexus-Ad-Ons/Credit-Card'])

  }
  navigateToInteriorDesign(){
    this.route.navigate(['/Nexus-Ad-Ons/Interior-Enquiry'])
  }
  navigateToFurnishing(){
    this.route.navigate(['/Nexus-Ad-Ons/Furniture-Enquiry'])
  }
  navigateToHomeAutomation(){
    this.route.navigate(['/Nexus-Ad-Ons/Home-Automation'])
  }
  navigateToPackers(){
    this.route.navigate(['/Nexus-Ad-Ons/Packers-&-Movers-Enquiry'])
  }
  navigateToSolar(){
    this.route.navigate(['/Nexus-Ad-Ons/solarEnquiry'])
  }
  navigateToCCtv(){
    this.route.navigate(['/Nexus-Ad-Ons/cctvEnquiry'])
  }
  navigateToDigitalSurvery(){
    this.route.navigate(['/Nexus-Ad-Ons/land-survey'])
  }
  navigateToLandFencing(){
    this.route.navigate(['/Nexus-Ad-Ons/land-fencing'])
  }
  navigateToPestControl(){
    this.route.navigate([''])
  }
  navigateToDrones(){
    this.route.navigate(['/Nexus-Ad-Ons/Drones'])
  }
  navigateToPropertyinsurance(){
    this.route.navigate(['/Nexus-Ad-Ons/Property-Insurance'])
  }
  navigateToPrefabProperty(){
    this.route.navigate(['/Nexus-Ad-Ons/Prefab-Homes-And-Properties'])
  }
  navigateToSearchProp(){
    this.route.navigate(['/search/search-prop-page1'])
  }
  navigateToPostProp(){
    this.route.navigate(['/Post-Property/propertyModules'])
  }
  navigateToLeads(){
    this.route.navigate(['/account/leads-properties'])
  }
  navigateToFavourite(){
    this.route.navigate(['/account/favorite-listings'])
  }
  
  



    getDynamicClassForMobile(countDash: any): string {
    if (countDash.moduleName === "Rent") {
      return 'light-red';
    } else if (countDash.moduleName === "Sale") {
      return 'light-blue';
    } else if (countDash.moduleName === "Projects") {
      return 'light-yellow';
    } else if (countDash.moduleName === "Plot & Land") {
      return 'light-purple';
      
    } 
    else if (countDash.moduleName === "PG / Hostel") {
      return 'light-green';
    
    }else if (countDash.moduleName === "Commercial") {
      return 'light-pink';
    }else {
      return 'pb-loans'; // Or any default class
    }
  }

  
  getDynamicClass(countDash: any): string {
    if (countDash.moduleName === "Rent") {
      return 'pb-rent';
    } else if (countDash.moduleName === "Sale") {
      return 'pb-sales';
    } else if (countDash.moduleName === "Projects") {
      return 'pb-projcts';
    } else if (countDash.moduleName === "Plot & Land") {
      return 'pb-sales';
      
    } 
    else if (countDash.moduleName === "PG / Hostel") {
      return 'pb-rent';
    
    }else if (countDash.moduleName === "Commercial") {
      return 'pb-commercial';
    }else {
      return 'pb-loans'; // Or any default class
    }
  }
  getImage(moduleName: string): string {
    switch (moduleName) {
      case 'Rent':
        return 'assets/mobile/img/rent-image.png';
      case 'Sale':
        return 'assets/mobile/img/sale-image.png';
      case 'Projects':
        return 'assets/mobile/img/real-estate-projects.png';
      case 'Plot & Land':
        return 'assets/mobile/img/location-pin.png';
        case 'PG / Hostel':
          return 'assets/mobile/img/double-bed.png';
      case 'Commercial':
        return 'assets/mobile/img/commercial-projects.png';
     
      default:
        return 'assets/img/default.png'; // Fallback image
    }
  }
  
  toggleNav() {
    this.navSideBar = !this.navSideBar;
   
  }
  openSidebar(){
    this.rsbService.sendSidebarMessage('openSidebar');
    this.bottomNav=false;

  }
  gotoChoosePlan(): void{
    this.route.navigate(['choosePlan'])
  }
  close(){
    this.navSideBar=false;
  }
  changeMainModule(module:string): void {
    this.selectedModule = module;
    // alert(module)
    this.moduleList.forEach((obj) => {
      if (module === obj.mainModuleId) {
        // alert("here");
        obj["selected"] = true;
      } else {
        obj["selected"] = false;
      }
    })
   
   if(this.isviewLeads) {
    this.getMyViewLeads();
   } else {
   // alert("getting here");
    this.getMyleads();
   }
   this.callApiBasedOnSelection();

  }
  onRadioChange(event: any) {
    this.selectedLeadType = event.target.value;
    // alert(this.selectedLeadType)
    this.callApiBasedOnSelection();
  }
  callApiBasedOnSelection() {
    //selected property
    if (this.selectedModule === 'properties' && this.selectedLeadType === 'leads') {
      this.rsbService.getMainLeadsOfAssociate().subscribe((rsp)=>{
        this.leadsCount = rsp.contents.length;
        this.tableRecords=rsp.contents;
        // alert(JSON.stringify(this.tableRecords));
      })
    }

    else if(this.selectedModule === 'properties' && this.selectedLeadType === 'dealLeads'){
      this.rsbService.getLeadsForProperties().subscribe((rsp)=>{
        this.leadsCount = rsp.contents.length;
        this.tableRecords=rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    }
    else if(this.selectedModule === 'properties' && this.selectedLeadType === 'siteVisitLeads'){
      this.rsbService.getLeadsForSiteVisitProperties().subscribe((rsp)=>{
        this.leadsCount = rsp.contents.length;
        this.tableRecords=rsp.contents;
        //(JSON.stringify(this.tableRecords))
      })
    }
    else if(this.selectedModule === 'properties' && this.selectedLeadType === 'emiLeads'){
      this.rsbService.getLeadsForEmiProperties().subscribe((rsp)=>{
        this.leadsCount = rsp.contents.length;
        this.tableRecords=rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    

    }
    else if(this.selectedModule === 'properties' && this.selectedLeadType === 'videoCall'){
      this.rsbService.getLeadsForVideocall().subscribe((rsp)=>{
        this.tableRecords=rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    }
        else {
        console.log('Please select a valid module and lead type');
    }
    
    //selected project
    
    if (this.selectedModule === 'projects' && this.selectedLeadType === 'leads') {

      this.rsbService.getMainLeadsOfAssociate().subscribe((rsp)=>{
        this.tableRecords=rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    }
    else if(this.selectedModule === 'projects' && this.selectedLeadType === 'dealLeads'){
      this.rsbService.getLeadsForProjects().subscribe((rsp)=>{
        this.tableRecords=rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    }
    else if(this.selectedModule === 'projects' && this.selectedLeadType === 'siteVisitLeads'){
      this.rsbService.getLeadsForSiteVisitProjects().subscribe((rsp)=>{
        this.tableRecords=rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    }
    else if(this.selectedModule === 'projects' && this.selectedLeadType === 'emiLeads'){
      this.rsbService.getLeadsForEmiProjects().subscribe((rsp)=>{
        this.tableRecords=rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })

    }
        else {
        console.log('Please select a valid module and lead type');
    }

    //selected pg/hostel
    if (this.selectedModule === 'pg/hostels' && this.selectedLeadType === 'leads') {
      this.rsbService.getMainLeadsOfAssociate().subscribe((rsp)=>{
        this.tableRecords=rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    }
        else {
        console.log('Please select a valid module and lead type');
    }
}
getPageNumbers(){
  const totalPages=Math.ceil(this.leadsCount/6)
  return Array(totalPages).fill(0).map((x,i)=>i+1)
}

 

  getMyViewLeads() {
    const selectedMainModuleId: Array<any> = this.moduleList.filter((obj) => {
      return obj.selected && obj.selected === true;
    })
    console.log("selectedMain module is",selectedMainModuleId);
    if (!selectedMainModuleId[0].moduleName.toUpperCase().includes('PG')) {
      this.rsbService.myViewLeads({ "mainModuleId": selectedMainModuleId && selectedMainModuleId.length ? selectedMainModuleId[0].mainModuleId : '' }).subscribe((rsp) => {
        let listings = rsp.contents[0];
        this.rsbLookup.setlistingId(listings.listingId)
        // listings.forEach((listingid)=>{
        //   this.rsbLookup.setlistingId(listingid.listingId)
        // })
        // alert(JSON.stringify(rsp.contents))
        if (rsp.statusCode === 0 && rsp.contents) {
          this.getMyViewLead = rsp.contents;
        } else {
          this.getMyViewLead = []
        }
      })
    }
    else {
      this.rsbService.myViewLeadsForPg({"mainModuleId": selectedMainModuleId && selectedMainModuleId.length ? selectedMainModuleId[0].mainModuleId : '' }).subscribe((rsp) => {
        if (rsp.statusCode === 0 && rsp.contents) {
          this.getMylead = rsp.contents;
        } else {
          this.getMylead = []
        }
      }, (err) => {
        this.getMylead = []
      })
    }
  }

  loadModuleList(): void {
    const vendorId = this.rsbLookup.getLoggedUser().vendorTypeId;

    this.rsbService.getAllMainModules({}).subscribe((rsp) => {
      if (rsp.statusCode === 0) {
        if (rsp.contents.length > 0) {

          this.moduleList = rsp.contents;
          this.moduleList = this.moduleList.filter((data) => {

            return data.vendorTypeId.includes(vendorId)
          })
          this.moduleList.forEach((obj) => {
            obj["selected"] = false
          })
          this.moduleList[0].selected = true;
          console.log(this.moduleList[0]);
        }
        else {
          this.moduleList = [];
        }
      }
    })


  }
  getDashboardCount(){
    this.rsbService.getDashboardCount({}).subscribe((rsp)=>{
      if(rsp.statusCode === 0) {
        this.countData = rsp.contents.map(item => {
          if (item.moduleName === 'Buy') {
            item.moduleName = 'Sale'; 
          }
          return item;
        });
      console.log("count dashboard",JSON.stringify(this.countData))
      }

    });
  }

  allLeads() {
    this.getMyLeadsData = true;
    this.isviewLeads = false;
    this.getMyleads();
  }
  viewLeads() {
    this.getMyLeadsData = false;
    this.isviewLeads = true;
    this.getMyViewLeads();

  }
  ngOnDestroy() {
    this.stopAutoSlide();
    if (this.restartAutoSlideSubscription) {
      this.restartAutoSlideSubscription.unsubscribe();
    }
  }


}
