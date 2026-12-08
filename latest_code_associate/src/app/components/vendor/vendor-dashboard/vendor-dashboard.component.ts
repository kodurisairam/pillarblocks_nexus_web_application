import {
  Component,
  OnInit,
  Renderer2,
  OnDestroy,
  AfterViewInit,
  HostListener
} from '@angular/core';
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
export class VendorDashboardComponent implements OnInit, OnDestroy {



  selectedModule: string = 'properties';
  // properties: any[] = [];

  moduleList: Array<any> = [];
  isMobileLayout: boolean = false;
  showMobileReferralBanner: boolean = true;
  referralSlides = [
    {
      title: 'Refer a friend and earn points',
      description: 'Invite friends to Pillar Blocks Nexus and grow your rewards balance.'
    },
    {
      title: 'Ready to grow your referral rewards?',
      description: 'Your first 5 referrals are free. Membership unlocks unlimited referrals.'
    },
    {
      title: 'Your next referral could bring you closer',
      description: 'Reach 500 points (₹500) to become eligible to claim rewards. Start sharing today.'
    }
  ];

  activeReferralIndex: number = 0;

  // Mobile Earn Commission Carousel

  mobileCommissionIndex: number = 0;

  private mobileCommissionTimer:
    ReturnType<typeof setInterval>;

  // Temporary UI data
  // TODO: Replace amounts with backend API response

  mobileCommissionSlides = [
    {
      title: 'Rent commission',
      amount: 'Earn ₹700 - ₹10,000*',
      iconClass: 'ri-home-4-line',
      iconBackground: '#ffd8db'
    },
    {
      title: 'Buy commission',
      amount: 'Earn ₹50,000 - ₹5L*',
      iconClass: 'ri-home-gear-line',
      iconBackground: '#e0e9fa'
    },
    {
      title: 'Plot & Land commission',
      amount: 'Earn ₹1*',
      iconClass: 'ri-map-pin-line',
      iconBackground: '#ffd8db'
    },
    {
      title: 'Commercial commission',
      amount: 'Earn ₹60,000 - ₹8.78 L*',
      iconClass: 'ri-building-2-line',
      iconBackground: '#fff5cf'
    }
  ];

  // Android Style Nexus Prime

  isMobilePrimeOpen: boolean = true;

  showAllMobilePrimeServices: boolean = false;
  // Recently Added Properties
  // Temporary UI data - replace with API response later

  mobileRecentProperties = [
    {
      id: 'demo-1',
      image: 'assets/img/demo-plot.jpg',
      price: '₹40,00,000',
      title: '200 SqYa Plot For Sale',
      location: 'Ibrahimpatnam, Hyderabad',
      commission: '1%',
      isFavorite: false
    },
    {
      id: 'demo-2',
      image: 'assets/img/demo-apartment.jpg',
      price: '₹1,05,00,000',
      title: '3 BHK Apartment For Sale',
      location: 'Chaitanyapuri, Hyderabad',
      commission: '2%',
      isFavorite: false
    }
  ];

  private referralSlideTimer: ReturnType<typeof setInterval>;
  recentListingCards: any[] = [];
  recentListingsTimer: any;
  getMylead: any;
  getMyViewLead: any;
  leadsCount: any;
  getMyLeadsData: boolean = true;
  isviewLeads: boolean = false;
  countData: Array<any>;
  isNavOpen = false;
  navSideBar: boolean = false;
  isUserMobile: any;
  assMobile: boolean = false;
  bottomNav: boolean = true;
  isEmiOption: boolean = true;
  private intervalId: any;

  lastLoginDate: any;
  count = 0;
  // selectedModuleInTable:any;

  selectedLeadType: string = 'leads';
  tableRecords: any;
  currentPlanName: string = 'No Plan';
  renewalDate: string = 'N/A';
  hasPaidPlan: boolean = false;

  // private subscription!: Subscription;
  // private timerSubscription!: Subscription;
  // isEmergencyContactEmpty = false;
  // ==================== COMMISSION CAROUSEL SLIDER VARIABLES ====================
  currentCommissionIndex: number = 0;
  private commissionTimerSubscription!: Subscription;

  slides = [
    { title: 'Buy commission', iconClass: 'ri-home-line text-success' },
    { title: 'Rent commission', iconClass: 'ri-key-line text-success' },
    { title: 'Plot & Land commission', iconClass: 'ri-map-pin-line text-success' },
    { title: 'Commercial commission', iconClass: 'ri-briefcase-line text-success' }
  ];
  // ==============================================================================





  constructor(
    private rsbService: RsbService,
    private rsbLookup: RsbLookupModel,
    private route: Router,
    private renderer: Renderer2,
    private http: HttpClient

  ) { }
  Postproperty(route: any) {
    this.route.navigate([route]);
  }
  Applyloan(route: any) {
    this.route.navigate([route]);
  }

  ngOnInit(): void {
    let dateString = this.rsbLookup.getLoggedUser()?.personalDetails?.profileExpiryStringDate ? this.rsbLookup.getLoggedUser()?.personalDetails?.profileExpiryStringDate : 'N/A';
    if (dateString != 'N/A') {
      const date = new Date(dateString);
      let day = date.getDate();
      let month = date.toLocaleString('default', { month: 'long' })
      let year = date.getFullYear();
      this.renewalDate = month + ' ' + day + ' ' + year
      // alert(this.renewalDate);
    }
    this.updateLayout();
    this.startReferralSlider();
    this.startMobileCommissionSlider();

    if (this.isMobileLayout) {
      this.loadRecentListings();
    }
    // this.isMobileLayout = window.innerWidth <= 1024;
    // window.onresize = () => this.isMobileLayout = window.innerWidth <= 1024;
    console.log("my lead")
    console.log(JSON.stringify(this.getMylead))
    console.log(this.rsbLookup.getLoggedUser())
    this.isUserMobile = this.rsbLookup.getLoggedUser()?.personalDetails?.mobile;
    if (this.isUserMobile.toString() === "6301164780") {
      this.assMobile = true;
    }
    this.getDashboardCount()
    this.loadModuleList();
    this.getCurrentPlan();

    setTimeout((obj) => {
      this.getMyleads();
    }, 1000)
    this.callApiBasedOnSelection();
    this.lastLoginDate = this.rsbLookup.getLoggedUser().lastLoginDetails ? this.rsbLookup.getLoggedUser().lastLoginDetails.createdAt : "";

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

    // ==================== NEW: START EARN COMMISSION TIMER ====================
    // this.startCommissionAutoSlide();
    // ====================================================================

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


  loadRecentListings(): void {
    this.rsbService.getAllLatestListings().subscribe(
      (rsp) => {
        if (!rsp || !Array.isArray(rsp.contents)) {
          return;
        }

        const groups = [
          { name: 'Villa', listings: [] as any[] },
          { name: 'Commercial Land', listings: [] as any[] },
          { name: 'Independent House', listings: [] as any[] },
          { name: 'Plot', listings: [] as any[] }
        ];

        rsp.contents.forEach((module: any) => {
          (module.listings || []).forEach((item: any) => {

            const title = String(
              item.propertyTitle || ''
            ).toLowerCase();

            if (module.moduleName === 'Plot & Land') {
              groups[3].listings.push(item);
            } else if (module.moduleName === 'Commercial') {
              groups[1].listings.push(item);
            } else if (title.includes('villa')) {
              groups[0].listings.push(item);
            } else if (title.includes('independent')) {
              groups[2].listings.push(item);
            }

          });
        });

        this.recentListingCards = groups.map(group => {

          const images: string[] = [];

          group.listings.forEach(item => {
            if (item.propertyPreviewImage) {
              images.push(item.propertyPreviewImage);
            }

            if (Array.isArray(item.images)) {
              item.images.forEach((image: string) => {
                if (image) {
                  images.push(image);
                }
              });
            }
          });

          return {
            name: group.name,
            count: group.listings.length,
            images: Array.from(new Set(images)),
            activeIndex: 0
          };
        });

        this.startRecentListingsSlideshow();
      },
      (error) => {
        console.error('RECENT LISTINGS ERROR:', error);
      }
    );
  }

  toggleMobilePropertyFavorite(property: any): void {

    property.isFavorite = !property.isFavorite;

    // TODO: Connect existing favorite API

  }


  async shareMobileRecentProperty(
    property: any
  ): Promise<void> {

    const shareText =
      property.title + '\n' +
      property.price + '\n' +
      property.location;

    try {

      if (navigator.share) {

        await navigator.share({
          title: property.title,
          text: shareText
        });

      } else if (navigator.clipboard) {

        await navigator.clipboard.writeText(
          shareText
        );

        alert('Property details copied');

      }

    } catch (error) {

      console.log('Share cancelled or unavailable');

    }

  }
  startRecentListingsSlideshow(): void {

    clearInterval(this.recentListingsTimer);

    this.recentListingsTimer = setInterval(() => {

      if (!this.isMobileLayout) {
        return;
      }

      this.recentListingCards.forEach(card => {

        if (card.images.length > 1) {
          card.activeIndex =
            (card.activeIndex + 1) % card.images.length;
        }

      });

    }, 3000);
  }

  startReferralSlider(): void {

    clearInterval(this.referralSlideTimer);

    this.referralSlideTimer = setInterval(() => {

      if (this.isMobileLayout &&
        this.showMobileReferralBanner) {

        this.activeReferralIndex =
          (this.activeReferralIndex + 1) %
          this.referralSlides.length;

      }

    }, 4000);

  }
  startMobileCommissionSlider(): void {

    clearInterval(this.mobileCommissionTimer);

    this.mobileCommissionTimer = setInterval(() => {

      if (this.isMobileLayout) {

        this.mobileCommissionIndex =
          (this.mobileCommissionIndex + 1) %
          this.mobileCommissionSlides.length;

      }

    }, 4000);

  }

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

  getCurrentPlan(): void {
    this.rsbService.activeWithAssociateProfile().subscribe(
      (res) => {

        const selectedPlan = res?.contents?.selectedActivePlan;

        if (
          selectedPlan &&
          selectedPlan.hasPaidPlan === true &&
          selectedPlan.isExpired === false
        ) {

          this.hasPaidPlan = true;

          this.currentPlanName = selectedPlan.planName;

          if (selectedPlan.expiryDate) {
            const date = new Date(selectedPlan.expiryDate);

            this.renewalDate = date.toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            });
          } else {
            this.renewalDate = 'N/A';
          }

        } else {

          this.hasPaidPlan = false;
          this.currentPlanName = 'No Plan';
          this.renewalDate = 'N/A';

        }

        console.log('Dashboard Current Plan:', this.currentPlanName);
        console.log('Dashboard Renewal Date:', this.renewalDate);
      },
      (error) => {
        console.error('Current plan API error:', error);

        this.hasPaidPlan = false;
        this.currentPlanName = 'No Plan';
        this.renewalDate = 'N/A';
      }
    );
  }
  @HostListener('window:resize')
  onWindowResize(): void {

    const wasMobile = this.isMobileLayout;

    this.updateLayout();

    if (!wasMobile &&
      this.isMobileLayout &&
      this.recentListingCards.length === 0) {

      this.loadRecentListings();

    }
  }

  updateLayout(): void {
    if (typeof window !== 'undefined') {
      this.isMobileLayout = window.innerWidth <= 1024;
    }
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

    const selectedMainModuleId: Array<any> = this.moduleList.filter((obj) => {
      return obj.selected === true;
    });

    console.log(
      'Selected main module:',
      selectedMainModuleId
    );

    // No selected module
    if (!selectedMainModuleId.length) {

      console.warn('No main module selected');

      this.getMylead = [];

      return;
    }

    const selectedModule = selectedMainModuleId[0];

    console.log(
      'Selected module name:',
      selectedModule.moduleName
    );

    const mainModuleId = selectedModule.mainModuleId;

    if (!selectedModule.moduleName.toUpperCase().includes('PG')) {

      this.rsbService.myLeads({
        mainModuleId: mainModuleId
      }).subscribe(
        (rsp) => {

          if (rsp.statusCode === 0 && rsp.contents) {
            this.getMylead = rsp.contents;
          } else {
            this.getMylead = [];
          }

        },
        (error) => {

          console.error(
            'myLeads API error:',
            error
          );

          this.getMylead = [];

        }
      );

    } else {

      this.rsbService.myLeadsForPg({
        mainModuleId: mainModuleId
      }).subscribe(
        (rsp) => {

          if (rsp.statusCode === 0 && rsp.contents) {
            this.getMylead = rsp.contents;
          } else {
            this.getMylead = [];
          }

        },
        (error) => {

          console.error(
            'myLeadsForPg API error:',
            error
          );

          this.getMylead = [];

        }
      );
    }
  }
  navigateToLoan() {
    this.route.navigate(['/Nexus-Ad-Ons/loans'])
  }
  navigateToProjectFinance() {
    this.route.navigate(['/Nexus-Ad-Ons/projectFinance'])
  }
  navigateToCreditScore() {
    this.route.navigate(['/Nexus-Ad-Ons/cibil'])
  }
  navigateToCreditCard() {
    this.route.navigate(['/Nexus-Ad-Ons/Credit-Card'])

  }
  navigateToInteriorDesign() {
    this.route.navigate(['/Nexus-Ad-Ons/Interior-Enquiry'])
  }
  navigateToFurnishing() {
    this.route.navigate(['/Nexus-Ad-Ons/Furniture-Enquiry'])
  }
  navigateToHomeAutomation() {
    this.route.navigate(['/Nexus-Ad-Ons/Home-Automation'])
  }
  navigateToPackers() {
    this.route.navigate(['/Nexus-Ad-Ons/Packers-&-Movers-Enquiry'])
  }
  navigateToSolar() {
    this.route.navigate(['/Nexus-Ad-Ons/solarEnquiry'])
  }
  navigateToCCtv() {
    this.route.navigate(['/Nexus-Ad-Ons/cctvEnquiry'])
  }
  navigateToDigitalSurvery() {
    this.route.navigate(['/Nexus-Ad-Ons/land-survey'])
  }
  navigateToLandFencing() {
    this.route.navigate(['/Nexus-Ad-Ons/land-fencing'])
  }
  navigateToPestControl() {
    this.route.navigate([''])
  }
  navigateToDrones() {
    this.route.navigate(['/Nexus-Ad-Ons/Drones'])
  }
  navigateToPropertyinsurance() {
    this.route.navigate(['/Nexus-Ad-Ons/Property-Insurance'])
  }
  navigateToPrefabProperty() {
    this.route.navigate(['/Nexus-Ad-Ons/Prefab-Homes-And-Properties'])
  }
  navigateToSearchProp() {
    this.route.navigate(['/search/search-prop-page1'])
  }
  navigateToPostProp() {
    this.route.navigate(['/Post-Property/propertyModules'])
  }
  navigateToLeads() {
    this.route.navigate(['/account/leads-properties'])
  }
  navigateToFavourite() {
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

    } else if (countDash.moduleName === "Commercial") {
      return 'light-pink';
    } else {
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

    } else if (countDash.moduleName === "Commercial") {
      return 'pb-commercial';
    } else {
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
 openSidebar() {
  this.rsbService.sendSidebarMessage('openSidebar');
}
  gotoChoosePlan(): void {
    this.route.navigate(['choosePlan'])
  }
  close() {
    this.navSideBar = false;
  }
  changeMainModule(module: string): void {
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

    if (this.isviewLeads) {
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
      this.rsbService.getMainLeadsOfAssociate().subscribe((rsp) => {
        this.leadsCount = rsp.contents.length;
        this.tableRecords = rsp.contents;
        // alert(JSON.stringify(this.tableRecords));
      })
    }

    else if (this.selectedModule === 'properties' && this.selectedLeadType === 'dealLeads') {
      this.rsbService.getLeadsForProperties().subscribe((rsp) => {
        this.leadsCount = rsp.contents.length;
        this.tableRecords = rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    }
    else if (this.selectedModule === 'properties' && this.selectedLeadType === 'siteVisitLeads') {
      this.rsbService.getLeadsForSiteVisitProperties().subscribe((rsp) => {
        this.leadsCount = rsp.contents.length;
        this.tableRecords = rsp.contents;
        //(JSON.stringify(this.tableRecords))
      })
    }
    else if (this.selectedModule === 'properties' && this.selectedLeadType === 'emiLeads') {
      this.rsbService.getLeadsForEmiProperties().subscribe((rsp) => {
        this.leadsCount = rsp.contents.length;
        this.tableRecords = rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })


    }
    else if (this.selectedModule === 'properties' && this.selectedLeadType === 'videoCall') {
      this.rsbService.getLeadsForVideocall().subscribe((rsp) => {
        this.tableRecords = rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    }
    else {
      console.log('Please select a valid module and lead type');
    }

    //selected project

    if (this.selectedModule === 'projects' && this.selectedLeadType === 'leads') {

      this.rsbService.getMainLeadsOfAssociate().subscribe((rsp) => {
        this.tableRecords = rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    }
    else if (this.selectedModule === 'projects' && this.selectedLeadType === 'dealLeads') {
      this.rsbService.getLeadsForProjects().subscribe((rsp) => {
        this.tableRecords = rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    }
    else if (this.selectedModule === 'projects' && this.selectedLeadType === 'siteVisitLeads') {
      this.rsbService.getLeadsForSiteVisitProjects().subscribe((rsp) => {
        this.tableRecords = rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    }
    else if (this.selectedModule === 'projects' && this.selectedLeadType === 'emiLeads') {
      this.rsbService.getLeadsForEmiProjects().subscribe((rsp) => {
        this.tableRecords = rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })

    }
    else {
      console.log('Please select a valid module and lead type');
    }

    //selected pg/hostel
    if (this.selectedModule === 'pg/hostels' && this.selectedLeadType === 'leads') {
      this.rsbService.getMainLeadsOfAssociate().subscribe((rsp) => {
        this.tableRecords = rsp.contents;
        // alert(JSON.stringify(this.tableRecords))
      })
    }
    else {
      console.log('Please select a valid module and lead type');
    }
  }
  getPageNumbers() {
    const totalPages = Math.ceil(this.leadsCount / 6)
    return Array(totalPages).fill(0).map((x, i) => i + 1)
  }



  getMyViewLeads() {

    const selectedMainModuleId: Array<any> = this.moduleList.filter((obj) => {
      return obj.selected === true;
    });

    console.log(
      'Selected main module for view leads:',
      selectedMainModuleId
    );

    // No selected module
    if (!selectedMainModuleId.length) {

      console.warn('No main module selected for view leads');

      this.getMyViewLead = [];

      return;
    }

    const selectedModule = selectedMainModuleId[0];

    console.log(
      'Selected module:',
      selectedModule
    );

    const mainModuleId = selectedModule.mainModuleId;

    if (!selectedModule.moduleName.toUpperCase().includes('PG')) {

      this.rsbService.myViewLeads({
        mainModuleId: mainModuleId
      }).subscribe(
        (rsp) => {

          if (rsp.statusCode === 0 && rsp.contents) {

            this.getMyViewLead = rsp.contents;

            if (rsp.contents.length > 0) {
              this.rsbLookup.setlistingId(
                rsp.contents[0].listingId
              );
            }

          } else {

            this.getMyViewLead = [];

          }

        },
        (error) => {

          console.error(
            'myViewLeads API error:',
            error
          );

          this.getMyViewLead = [];

        }
      );

    } else {

      this.rsbService.myViewLeadsForPg({
        mainModuleId: mainModuleId
      }).subscribe(
        (rsp) => {

          if (rsp.statusCode === 0 && rsp.contents) {
            this.getMylead = rsp.contents;
          } else {
            this.getMylead = [];
          }

        },
        (error) => {

          console.error(
            'myViewLeadsForPg API error:',
            error
          );

          this.getMylead = [];

        }
      );
    }
  }

  loadModuleList(): void {

    const loggedUser = this.rsbLookup.getLoggedUser();
    const vendorId = loggedUser?.vendorTypeId;

    this.rsbService.getAllMainModules({}).subscribe(
      (rsp) => {

        if (rsp.statusCode === 0 && rsp.contents?.length > 0) {

          // Get modules from API
          this.moduleList = rsp.contents;

          // Keep only modules belonging to this vendor
          this.moduleList = this.moduleList.filter((data) => {

            return data.vendorTypeId &&
              vendorId &&
              data.vendorTypeId.includes(vendorId);

          });

          // Set all modules as not selected
          this.moduleList.forEach((obj) => {
            obj.selected = false;
          });

          // Select first module only if one exists
          if (this.moduleList.length > 0) {

            this.moduleList[0].selected = true;

            console.log(
              'Selected module:',
              this.moduleList[0]
            );

          } else {

            console.warn(
              'No modules available for vendor:',
              vendorId
            );

          }

        } else {

          this.moduleList = [];

          console.warn('No modules returned from API');

        }

      },
      (error) => {

        console.error(
          'getAllMainModules API error:',
          error
        );

        this.moduleList = [];

      }
    );
  }
  getDashboardCount() {
    this.rsbService.getDashboardCount({}).subscribe((rsp) => {
      if (rsp.statusCode === 0) {
        this.countData = rsp.contents.map(item => {
          if (item.moduleName === 'Buy') {
            item.moduleName = 'Sale';
          }
          return item;
        });
        console.log("count dashboard", JSON.stringify(this.countData))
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
    clearInterval(this.recentListingsTimer);
    clearInterval(this.referralSlideTimer);
    clearInterval(this.mobileCommissionTimer);
    this.stopAutoSlide();
    if (this.restartAutoSlideSubscription) {
      this.restartAutoSlideSubscription.unsubscribe();
    }
  }



}
