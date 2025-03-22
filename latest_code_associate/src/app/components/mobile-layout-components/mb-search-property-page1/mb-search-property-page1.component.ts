import { MapsAPILoader } from '@agm/core';
import { Component, OnInit, ElementRef, ViewChild, NgZone, ChangeDetectorRef, HostListener, AfterViewInit, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { BUS_EVENTS, MessageService } from 'src/app/common/events/message.service';
import { RsbLookupModel } from 'src/app/common/model/rsb-lookup.model';
import { RsbService } from 'src/app/service/rsb.service';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-mb-search-property-page1',
  templateUrl: './mb-search-property-page1.component.html',
  styleUrls: ['./mb-search-property-page1.component.css']
})
export class MbSearchPropertyPage1Component implements OnInit {
  @ViewChild('cityInput') cityInput!: ElementRef;
  private cityTextRef: ElementRef;
  @ViewChild('cityEntryBox') cityEntryBox!: ElementRef;
  private cityAutocomplete: any;
  private requestPlace: any;
  currentCoordinates: any;
  searchboxFocus: boolean = true;
  selectedSubCategory:any = {}
  currentRotation = 0;
  searchMore: boolean;
  searchInt: boolean = true;
  selectedModule: any = {};
  bugetList:any = [];
  selectedCountry: any;
  moduleSubscription: Subscription;
  private messageService: MessageService;
  selectedProperty: any;
  private cityText: ElementRef;
  private geoCoder;
  mapRestriction: any;
  selectedCategory: any ;
  changeCurrentLocationCountry: boolean = false;
  cities: Array<any> = [];

  cityBounds: any;
  subCategoryOpen:boolean=false;
  selectedSubCatList = [];
  pincode:any;
  localityAutoComplete: any;
  categoryList: Array<any> = [];
  subCatFullList: Array<any> = [];
  getActiveAttrributeNames:any;
  typePG = false;
  selectedSubCats: string[] = [];
  isDropDownVisible:boolean=false;
  cityAutoComplete:any;
  visibleDropdown:boolean=false;
  isMobileLayout:boolean=false;
  attrList: Array<any> = [];
  selAttributeProperty = [];
  listingCount:any;
  selectedAddMoreCity:any;
  searchForm:FormGroup;
  @ViewChild('cityInput') set getCityEle(cityElement: ElementRef) {
    this.cityTextRef = cityElement;
    if (this.cityTextRef && this.lookupModel.selectedCountry && this.lookupModel.isBrowser) {
      if (!this.cities.length && this.searchInt) {
        //console.log(this.lookupModel.getCurrentLocation());
        let obj = this.lookupModel.getCurrentLocation();
        let latlang = { lat: obj.latitude, lng: obj.longitude };
        this.fullCity.cityName = obj.city;
        this.requestPlace = {
          componentRestrictions: {
            country: this.lookupModel.selectedCountry.twoDigitCountryCode,
          },
          types: ['(cities)'],
          //bounds: this.cities.length ? this.cityBounds : [], //no need
          //strictBounds: true //no need
        }
        if (!this.geoCoder) {
          this.loadMapsApi();
        } else {
          this.cityAutocomplete = new google.maps.places.Autocomplete(this.cityTextRef.nativeElement, this.requestPlace);
          this.cityAutocomplete.addListener('place_changed', this.changeEvent);
          this.getAddress(latlang);
        }
      }
      //this.prepareAutoComplete();
    }
  }

  loadMapsApi(): void {
    this.mapsAPILoader.load().then(() => {
      this.geoCoder = new google.maps.Geocoder;
      // this.cityAutocomplete = new google.maps.places.Autocomplete(this.cityTextRef.nativeElement, this.requestPlace);
      // this.cityAutocomplete.addListener('place_changed', this.changeEvent);
      // this.prepareAutoComplete();
    });
  }

  changeEvent = (): void => {
    // this.ngZone.run(() => {
    //get the place result
    let place: google.maps.places.PlaceResult = this.cityAutocomplete.getPlace();

    //verify yt67
    if (!place || place.geometry === undefined || place.geometry === null) {
      return;
    }
    if (place.geometry && place.geometry.location) {
      let viewport = place.geometry.viewport;
      this.fullCity = {
        cityName: place.name,
        macroCity: place.address_components[1].long_name,
        cityBounds: place.geometry.viewport,
        zip: '',
        lat: place.geometry.location.lat(),
        long: place.geometry.location.lng(),

      }
      this.cityBounds = place.geometry.viewport;
      this.cityAuto.setValue(place.name);
      this.cities.push(this.fullCity)
      this.change.detectChanges();
      this.lookupModel.addItem(this.fullCity);
      this.city.setValue("");
      if (this.cities.length == 1) {
        this.cityTextRef.nativeElement.placeholder = "Add More Locations...";
        this.cityAutocomplete.unbind("bounds");
        this.cityAutocomplete.setTypes(["geocode"]);
        this.cityAutocomplete.setBounds(viewport);
        this.cityAutocomplete.setOptions({
          strictBounds: true,
        });
      }
      if (this.cities.length == 4) {
        this.cityTextRef.nativeElement.disabled = "disabled";
        //this.cityTextRef.nativeElement.style="{background:'#c1c1c1'}";
      }
    }
    this.getCitiesList();
    this.getAddress({ lat: place.geometry.location.lat(), lng: place.geometry.location.lng() });
    // this.submit();
    //});
  }

  getCitiesList(): string {
    if (this.cities.length > 0) {
      const cities: any = this.cities?.map((obj) => {
        return obj.cityName;
      })
      return cities
    } else {
      return null;
    }
  }

  loadCurrentLocation(): void {
    const addr = this.lookupModel.getPositionAddress();
    this.changeCurrentLocationCountry = false;
    if (addr && addr.city) {
      this.city.setValue(addr.city);
      // this.cityAuto.setValue(addr.city);
      // this.submit();
      const selectedCountry = this.lookupModel.getCountry();
      if (addr.country !== selectedCountry.twoDigitCountryCode && addr.country !== selectedCountry.threeDigitCountryCode) {
        const countryList = this.lookupModel.getCountryList();
        let country = countryList.find(country => country.twoDigitCountryCode === addr.country);
        if (!country) {
          country = countryList.find(country => country.threeDigitCountryCode === addr.country);
        }
        if (country) {
          this.lookupModel.setCountry(country);
          this.changeCurrentLocationCountry = true;
          //this.messageService.sendMessage(new Message(BUS_EVENTS.LOCATION_CHANGE, country.codeId));
        }
      }
    } else {
      this.currentCoordinates = this.lookupModel.getCurrentPosition();
      if (this.currentCoordinates) {
        this.getAddress(this.currentCoordinates, true);
      } else {
        this.city.reset();
        this.cityAuto.reset();
        this.toastrService.warning('Please enable location.', 'Warning');
      }
    }
  }
  searchPropertyPage(){
    this.router.navigate(['/search/search-prop-page1'])
     }
    //  getModuleNames(): string {
    //   return this.lookupModel.getModuleList().map(module => module.moduleName).join('  ');
    // }
  

  getAddress(latLng: { lat: number, lng: number }, loadCity: boolean = false) {
    // if(latLng)
    this.geoCoder.geocode({ 'location': latLng }, (results, status) => {
      if (status === 'OK') {
        // console.log(results);
        const postAddress = results.find(item => item.types.indexOf("locality") !== -1); //'postal_code'
        const postAddresspin = results.find(item => item.types.indexOf("postal_code") !== -1);
        //console.log(postAddress)
        if (postAddress) {
          this.fullCity.macroCity = postAddress.address_components[2].long_name;
          const city = postAddress.address_components.find(comp => comp.types.indexOf('locality') !== -1);
          if (city && loadCity) {
            this.city.setValue(city.long_name);
            this.cityAuto.setValue(city.long_name);
            this.fullCity.cityName = city.long_name;
            this.fullCity.cityBounds = postAddress.geometry.viewport;
            //this.submit();
          }
          const postalCode = postAddresspin.address_components.find(comp => comp.types.indexOf('postal_code') !== -1);
          if (postalCode) {
            this.fullCity.zip = postalCode.long_name;
            this.cities.length ? this.cities[this.cities.length - 1].zip = postalCode.long_name : "";
          }
          // console.log('FULL CITY ADDRESS :: ' , this.fullCity);
          if (!this.cities.length) {
            this.fullCity.lat = latLng.lat;
            this.fullCity.long = latLng.lng;
            this.fullCity.cityBounds = postAddress.geometry.viewport;
            this.fullCity.cityName = city.long_name;
            //let boundsCur = this.fullCity.cityBounds;
            this.cities.push(this.fullCity)
            this.change.detectChanges();
            this.lookupModel.addItem(this.fullCity)
            //console.log(this.fullCity);
            this.cityTextRef.nativeElement.placeholder = "Add more Locations";
            this.cityAutocomplete.unbind("bounds");
            this.cityAutocomplete.setTypes(["geocode"]);
            this.cityAutocomplete.setBounds(this.fullCity.cityBounds);
          }
          console.log(this.cities)
        }
      }
    });
  }

  fullCity = {
    cityName: '',
    cityBounds: {},
    zip: '',
    macroCity: '',
    lat: 0,
    long: 0
  };
  // private localityText: ElementRef;
  // @ViewChild('localityText') set localityEle(lclElement: ElementRef) {
  //   if (lclElement) {
  //     this.localityText = lclElement;
  //   }
  // }
  currentCity: any;
  occupancyTypes: any = [];
  private landmarkText: ElementRef;
  @HostListener('document:click', ['$event'])
  onClick(event: Event) {
    if (this.cityEntryBox && !this.searchboxFocus) {
      if (!this.cityEntryBox.nativeElement.contains(event.target)) {
        // Click occurred outside the element
        this.searchboxFocus = true;
        this.searchMore = this.cities.length > 1 && this.searchboxFocus ? true : false;
      }
    }
  }
  startSearch(): void {
    this.searchboxFocus = false;
    this.searchMore = this.cities.length > 1 && this.searchboxFocus ? true : false;
  }

  constructor(
    private mapsAPILoader: MapsAPILoader,
    private ngZone: NgZone,
    public lookupModel: RsbLookupModel,
    private fb: FormBuilder,
    private router: Router,
    private rsbService: RsbService,
    private toastrService: ToastrService,
    private change : ChangeDetectorRef 

  ) { 
    this.mapsAPILoader.load().then(() => {
      this.geoCoder = new google.maps.Geocoder;
    });
    this.loadMapsApi();
  }
 

  ngOnInit(): void {
    this.isMobileLayout = window.innerWidth <= 1024;
    window.onresize = () => this.isMobileLayout = window.innerWidth <= 1024;
    this.searchForm = this.fb.group({
      cat: ['', [Validators.required]],
      city: [ ''],
      cityAuto: [''],
      beds: ['']

    })
    // this.getListings();
    // this.getCategories();
    // this.cat.valueChanges.subscribe((val) => {
    //   alert("getting value into subscribe");
    //   if (val===true) {
    //     const cateogry = this.categoryList.find(cat => cat.categoryId === val);
    //     alert(cateogry)

    //     this.selectedCategory = cateogry;
    //     alert("selecte cat"+this.selectedCategory)
    //     alert(JSON.stringify(this.selectedCategory))

    //     this.lookupModel.setCategory(cateogry);
    //     this.selectedSubCats = [];
    //   }
    // });
    this.selectedCountry = this.lookupModel.getCountry();
    this.selectedModule = this.lookupModel.getModule() ? this.lookupModel.getModule() : { moduleId: this.selectedCountry.moduleId ,moduleName:"Rent"};
    
    // this.moduleSubscription = this.messageService.onMessage(BUS_EVENTS.MODULE_CHANGE, (val) => {
    //   if (val && val !== this.selectedModule.moduleId) {
    //     // this.subCat.reset();
    //     // this.subCat.setValue('');
    //     this.selectedModule = this.lookupModel.getModule();
    //   }
    // });
    if (this.lookupModel.getCountry()) {
    }

    this.selectedModule = this.lookupModel.getModuleList()[0];
    this.selectedAddMoreCity=this.lookupModel.getSelectedAddMoreCity()

    const module = this.lookupModel.getModuleList();
    if (module[0].moduleId) {
      this.selectedModule = module[0]
      this.getCategories();
    }
    this.getActiveBudgets();
    this.lookupModel.cities$.subscribe((array) => {
      this.cities = array;
    });
  }
  ngAfterViewInit() {
    this.initializeAutocomplete();
  }

  initializeAutocomplete() {
    if (this.cityInput) {
      this.cityAutocomplete = new google.maps.places.Autocomplete(
        this.cityInput.nativeElement,
        { types: ['(cities)'] } // Restrict to cities
      );

      // Listen for place selection
      this.cityAutocomplete.addListener('place_changed', () => {
        let place: google.maps.places.PlaceResult = this.cityAutocomplete.getPlace();
        console.log('Selected Place:', place);

        if (!place.geometry) {
          console.error('No details available for the selected location.');
          return;
        }

        // You can now use place.formatted_address, place.geometry.location, etc.
      });
    }
  }
  // ngAfterViewInit(): void {
  //   const module = this.lookupModel.getModuleList();
  //   if (module[0].moduleId) {
  //     this.getCategories();
  //   }
  
  // }

  getBasicAttributesWithAttributeName(): void {
    const args = {
      attributeName: "Occupancy Type"
    }
    this.rsbService.getBasicAttributesBasedOnName(args).subscribe((rsp) => {
      if (rsp.statusCode === 0) {
        this.occupancyTypes = rsp.contents;
      }

    })
  }

  addMoreLocations(): void{
    this.router.navigate(['/search/add-more-locations']);
  }

  selectSubcat(event, subindex, type?: String): void {
    // alert("gett hereee");
    if (type == 'property') {
      //const index = this.selectedSubCats.indexOf(event.target.value);
      const checked = event.target.checked
      this.selectedCategory.subCategory[subindex].isSelected = checked;
      if (checked) { //index !== -1
        this.selectedSubCats.push(event.target.value);
      } else {
        this.selectedSubCats.splice(subindex, 1);
      }
    } else {
      const checked = event.target.checked;
      this.occupancyTypes[0].attributeProperties[subindex]["isSelected"] = checked;
      console.log("occupancy types is", this.occupancyTypes[0].attributeProperties);
      if (checked) {
        this.selectedSubCats.push(event.target.value);
      } else {
        this.selectedSubCats.splice(subindex, 1);
      }
    }
  }

  selectPgSubCat(event, subIndex): void {
    //alert("getting here");
    const checked = event.target.checked;
    this.occupancyTypes[0].attributeProperties[subIndex]["isSelected"] = checked;
    console.log("occupancy types is", this.occupancyTypes[0].attributeProperties);
    if (checked) {
      this.selectedSubCats.push(event.target.value);
    } else {
      this.selectedSubCats.splice(subIndex, 1);
    }
  }
  // subCatOpen(category: any) {
  //   const catego = category.subCategory;
    
  //   catego.forEach((item: any, index: number) => {
  //     alert(`Item ${index}: ${item.subCategoryName}`);
  //   });
  
  //   this.subCategoryOpen = true;
  // }
  
  submit(){
    // alert("getting")

    // let selectedOccpency = []
    // if (this.typePG) {
    //   selectedOccpency = this.occupancyTypes[0]?.attributeProperties?.filter(re => re.isSelected);
    // }
    // if ((this.searchForm.invalid && !this.typePG) || !this.cities.length || (!selectedOccpency.length  && this.typePG)) { //this.city.value !== this.cityAuto.value
    //   if (!this.cities.length) {
    //     this.city.setErrors({ required: true });
    //   }
    //   return;
    // } else {
    // }
    let location = "", pincode = "", lat = "", long = "";
    this.cities.filter((item, index) => {
      index ? location = location ? location + "," + item.cityName : item.cityName : "";
      pincode = pincode ? pincode + "," + item.zip : item.zip;
      lat = lat ? lat + "," + item.lat : item.lat;
      long = long ? long + "," + item.long : item.long;
    })
    this.lookupModel.setCity(this.fullCity);
    this.lookupModel.setLocality(null);
    this.lookupModel.setSubCategory(null);
    this.lookupModel.selectedSubCatList = this.selectedSubCats;
    this.lookupModel.setCategoryList(this.categoryList);
    var routeName = "/search/listings"
    if(this.selectedModule.moduleName.toUpperCase().includes("PROJECT")){
      routeName="/search/project"
    } else if(this.selectedModule.moduleName.toUpperCase().includes("HOSTEL")){
      routeName="/search/pg"
    }
    if (routeName !== "/search/pg") {

      this.router.navigate(
        [routeName, this.cities[0].cityName?this.cities[0].cityName:'all', this.selectedCategory.categoryName.replaceAll(' ', '-')],
        {
          queryParams: {
            cat: this.selectedCategory.categoryId,
            subcat: this.getSubCategoryFilterValues().toString(),
            city: this.cities[0].cityName, //this.fullCity.macroCity,
            location: location, //this.city.value,
            zip: pincode, //this.fullCity.zip,
            lat: lat,  //this.fullCity.lat,
            long: long,  //this.fullCity.long,
            module: this.selectedModule.moduleId,
            country: this.lookupModel.getCountry().codeId,
            cityBounds: JSON.stringify(this.cities[0].cityBounds),
            attribute: this.getAttributeFilterValues(),
          }
        });
    } 
    else {
      this.router.navigate(
        [routeName, this.cities[0].cityName ? this.cities[0].cityName : 'all'],
        {
          queryParams: {
            subcat: this.selectedSubCats && this.selectedSubCats.length ? this.selectedSubCats.toString() : '',
            city: this.cities[0].cityName, //this.fullCity.macroCity,
            location: location, //this.city.value,
            zip: pincode, //this.fullCity.zip,
            lat: lat,  //this.fullCity.lat,
            long: long,  //this.fullCity.long,
            module: this.selectedModule.moduleId,
            country: this.lookupModel.getCountry().codeId,
            cityBounds: JSON.stringify(this.cities[0].cityBounds),
            attribute: 'abc'
          }
        });
    }

  } 
  getBedSharingIcon(swatchName: string): string | null {
    switch (swatchName) {
      case 'Single Room':
        return 'assets/mobile/img/single-bed.png';
      case 'Twin Sharing':
        return 'assets/mobile/img/twin-beds.png';
        case 'Triple Sharing':
        return 'assets/mobile/img/three-beds.png';
        case 'Quad Room':
          return 'assets/mobile/img/double-bed.png';
          case 'Dormitory':
          return 'assets/mobile/img/double-bed.png';
      default:
        return null;
    }
  }
  getSubCategoryIcon(subCatName:string): string | null {
    switch(subCatName){
      case 'Independent House':
        return 'assets/mobile/img/Independent.png';
        case 'Villa':
          return 'assets/mobile/img/mb-villa-icon.png';
          case 'Apartment':
            return 'assets/mobile/img/apartment.png';
          
    }


  }
  getPropertyIcon(propType:string): string | null {
    switch(propType){
      case 'Residential':
        return 'assets/mobile/img/mb-flat-icon.png';
        case 'Commercial':
          return 'assets/mobile/img/buildings.png';
    
          
    }
  }
  
  toggleDropdown(){
    this.isDropDownVisible=!this.isDropDownVisible;

  }
  profile() : void {
    // window.location.href= APIURL.WEBSITE_URL+'/account/myprofile'
    this.closeDropdown();
    this.router.navigate(['/account/associateMyProfile'])
  }
  profileDropdown(){
    this.visibleDropdown=!this.visibleDropdown
  
  }
  backToSearchProp(){
    // this.router.navigate(['/search/searchProp']);
    this.router.navigate(['dashboard']);
  }
  myfavorites(){
    this.closeDropdown();
    // window.location.href= APIURL.WEBSITE_URL+'/account/favorites'
  }
  favoriteListing(){
    this.closeDropdown();
    this.router.navigate(['/account/favorite-listings'])

    // window.location.href= APIURL.WEBSITE_URL+'/account/favorites'
  }

  favoriteProjects(){
    this.closeDropdown();
    this.router.navigate(['/account/favorite-projects'])

    // window.location.href= APIURL.WEBSITE_URL+'/account/favorites'
  }
  favoritePgHostel(){
    this.closeDropdown();
    this.router.navigate(['/account/favorite-hostels'])

    // window.location.href= APIURL.WEBSITE_URL+'/account/favorites'
  }
  getLeadsForProperties(){
    this.closeDropdown();
    this.router.navigate(['/account/leads-properties'])

  }
  getLeadsForProjects(){
    this.closeDropdown();
    this.router.navigate(['/account/leads-projects'])

  }
  getLeadsForPgHostels(){
    this.closeDropdown();
    this.router.navigate(['/account/leads-pgHostels'])

  }
  changepwd(){
    this.closeDropdown();
    this.router.navigate(['/account/change-password'])
    // window.location.href= APIURL.WEBSITE_URL+'/account/changepassword'
  }
  closeDropdown() {
    this.visibleDropdown = false;
  }

  removeEle(index: number) {
    this.cities.splice(index, 1);
    this.lookupModel.removeItem(index);
    this.searchInt = false;
    this.cityTextRef.nativeElement.disabled = null;
    if (!this.cities.length) {
      this.cityTextRef.nativeElement.placeholder = "Search By City , Location";
      //this.cityAutocomplete.unbind("bounds");
      this.cityAutocomplete.setTypes(['(cities)']);
      //this.cityAutocomplete.setBounds({});
      this.cityAutocomplete.setOptions({
        strictBounds: false,
      });
    }
  }
  getIcon(val: string): string {
    switch (val) {
      case 'Rent':
        return 'assets/img/Rent.svg';
       case 'Buy':
        return 'assets/img/Buy.svg';
       case 'Projects':
        return 'assets/img/Projects.svg';
       case 'PG / Hostel':
         return 'assets/img/Pg&hostel.svg';
       case 'Plot & Land':
         return 'assets/img/Plot & Land.svg';
        case 'Commercial':
          return 'assets/img/Commercial.svg';
          
      
      default:
        return ''; 
    }
  }

  selectSubCategory(event,subindex, type?: String): void {

    if (type == 'property') {
      //const index = this.selectedSubCats.indexOf(event.target.value);
      const checked = event.target.checked
      this.selectedCategory.subCategory[subindex].isSelected = checked;
      if (checked) { //index !== -1
        this.selectedSubCats.push(event.target.value);
      } else {
        this.selectedSubCats.splice(subindex, 1);
      }
      
    } else {
      const checked = event.target.checked;
      this.occupancyTypes[0].attributeProperties[subindex]["isSelected"] = checked;
      console.log("occupancy types is", this.occupancyTypes[0].attributeProperties);
      if (checked) {
        this.selectedSubCats.push(this.occupancyTypes[0].attributeProperties[subindex].propertyId);
      } else {
        this.selectedSubCats.splice(subindex, 1);
      }
    }
    this.getPropertyListings();
    
  }

  prepareCityAutocomplete(): void {
    if(this.checkReadOnly()) {
      return;
    }
    this.city.enable();
    this.mapsAPILoader.load().then(() => {
      this.geoCoder = new google.maps.Geocoder;
      this.cityAutoComplete = new google.maps.places.Autocomplete(this.cityText.nativeElement, {
      
        types: ['(cities)'],
        //bounds: []
        strictBounds: true
      });
      this.cityAutoComplete.addListener("place_changed", () => {
        this.ngZone.run(() => {
          //get the place result
          let place: google.maps.places.PlaceResult = this.cityAutoComplete.getPlace();

          //verify result
          if (place.geometry === undefined || place.geometry === null) {
            return;
          }
          this.mapRestriction = {
            latLngBounds: place.geometry.viewport,
            strictBounds: true
          };
          this.cityBounds = place.geometry.viewport;
          this.city.setValue(place.name);
          this.cityAuto.setValue(place.name);
          // this.locality.reset();
          // this.localityAuto.reset();
          // this.pincode.reset();
          const postalCode = place.address_components.find(comp => comp.types.indexOf('postal_code') !== -1);
          if (postalCode) {
            this.pincode.setValue(postalCode.long_name);
          }
        });
      });
    });
  }

  getActiveBudgets(): void {
    this.rsbService.getActiveBudgetsForFilters(this.selectedModule.moduleId).subscribe((rsp) => {
      if (rsp.statusCode === 0 && rsp.contents) {
        this.bugetList = rsp.contents;
      } else {
        this.bugetList = [];
      }
    });
  }

  pgSubCatOpen(category:any) : void {
    this.attrList = [];
    this.selectedCategory = category;
    this.lookupModel.setCategory(this.selectedCategory);
    this.subCategoryOpen = true;
    this.rsbService.getAllPgAttributesForWebsiteFilters(this.selectedModule.moduleId).subscribe((rsp)=>{
      if(rsp.statusCode===0){
        if (rsp.statusCode === 0 && rsp.contents) {
          this.attrList = rsp.contents;
          this.attrList.map(item => item.setAttrCount = []);
          const attr = this.attrList.find(item => item.isDefault);
          if (attr) {
            this.beds.setValue(attr.attributePropertyId);
          }
        } else {
          this.attrList = [];
        }
      }
    })
  }
  subCatOpen(category: any): void {
    // alert("getting"+JSON.stringify(category))
    if(this.selectedCategory != category.categoryId) {
    this.attrList = [];
    this.selectedCategory = category;
    this.lookupModel.setCategory(this.selectedCategory);
    this.subCategoryOpen = true;
    this.rsbService.getAllAttribtesForWebsiteFilters().subscribe((rsp)=>{
      if(rsp.statusCode===0){
        if (rsp.statusCode === 0 && rsp.contents) {
          this.attrList = rsp.contents;
          this.attrList.map(item => item.setAttrCount = []);
          const attr = this.attrList.find(item => item.isDefault);
          if (attr) {
            this.beds.setValue(attr.attributePropertyId);
          }
        } else {
          this.attrList = [];
        }
      }
    })
  } else {
    return ;
  }
    //this.getPropertyListings();

    
  }
  getSubCategoryFilterValues(): any[] {
    //alert("getting here 1");
    let subCategoryFil = []
    this.selectedCategory.subCategory.forEach(prop => {
      if (prop.isSelected) {
        subCategoryFil.push(prop.subCategoryId)
      }
    });
    // alert("getting here");
    this.selectedSubCatList = subCategoryFil;
    //alert(this.selectedSubCatList.length);
    return subCategoryFil;
  }
  getPropertyListings(){
    let routeName;
    const args = {
      moduleId: [this.lookupModel.getModule().moduleId],
      categoryId: this.lookupModel.getCategory().categoryId,
      subCategoryId: this.getSubCategoryFilterValues(),
      // attributes: this.getAttributeFilterValues(),
      attributes: this.getAttributeFilterValues(),
      // budgets: this.getBudgetFilterValues(),
       budgets:[],
      // priceTypeId: this.selectedBudget ? this.lookupModel.getCountry().codeId : '',
      priceTypeId:"hCDjcS",
      // city: this.cities[0].cityName,

      city:"Hyderabad",//this.selectedCity ? this.selectedCity.cityName : this.queryParams.city,
      location: location,//this.selectedCity ? "" : this.queryParams.location,
      // area: this.locality.value,
      area: "",

      // macroCity: this.selectedCity ? this.selectedCity.macroCity : '',
      macroCity:"India",

      countryId: this.lookupModel.getCountry().codeId,
      // latitude: lat,        //this.selectedLocality ? this.selectedLocality.latitude.toFixed(2) : (this.selectedCity ? this.selectedCity.lat : ''),
      latitude: "17.4227456",
      longitude: "78.462976",//this.selectedLocality ? this.selectedLocality.longitude.toFixed(2) : (this.selectedCity ? this.selectedCity.long : ''),
      // max: this.selectedLocality ? 3000 : 0,
      max: 0,

      zip: 500482,//this.selectedCity ? this.selectedCity.zip : this.queryParams.zip,
      // listings: this.listings,
      listings:[{}],


      customerListings: this.lookupModel.getLoggedUser() ? this.lookupModel.getLoggedUser().listings : [],
      // minDistance: this.minDistance,
      // maxDistance: this.maxDistance,
      minDistance: 1000,

      maxDistance: 2000,

      allSubCat: this.selectedCategory.subCategory,
      // skipListingRecords: this.listingContents,
      // nearBySkipListingRecords: this.nearByListingContents,
      skipListingRecords:2,

      nearBySkipListingRecords:0,

      // sortVal: this.sortValue
      sortVal:''

    };
    if(this.selectedModule.moduleName.toUpperCase().includes("PROJECT")){
      routeName="project"
    } else if(this.selectedModule.moduleName.toUpperCase().includes("HOSTEL")){
      routeName="pg"
    }
    if(routeName === "project") {
    this.rsbService.getProjectsBasedOnFilters(args).subscribe((rsp) => {
      if(rsp.statusCode===0){
        this.listingCount=rsp.projects.length;
      }

    })
  } else if(routeName === "pg") {
    this.rsbService.getHostelsForFilters(args).subscribe((rsp) => {
      if(rsp.statusCode===0){
        this.listingCount=rsp.count;
      }

    })
  } else {
    this.rsbService.getListingsBasedOnFilters(args).subscribe((rsp) => {
      if(rsp.statusCode===0){
        this.listingCount=rsp.count;
      }

    })
  }

  }
  filterByAttribute(pindex: any, cindex: any, getListings?: boolean): void {
    // alert("gettingsss"+cindex);
    // alert("gettingsss"+pindex);
    // this.minDistance = 1000;
    // this.maxDistance = 20000;
    //console.log(this.attrList[pindex].attributeProperties[cindex]);
    //attribute.isSelected = !attribute.isSelected;
    this.attrList[pindex].attributeProperties[cindex].isSelected = !this.attrList[pindex].attributeProperties[cindex].isSelected;
    // this.attrList[pindex].setAttrCount = this.attrList[pindex].attributeProperties[cindex].isSelected ? this.attrList[pindex].setAttrCount +1 : this.attrList[pindex].setAttrCount-1;
    if (this.attrList[pindex].attributeProperties[cindex].isSelected) {
      this.attrList[pindex].setAttrCount.push(this.attrList[pindex].attributeProperties[cindex].swatchName);
    } else {
      var eleInd = this.attrList[pindex].setAttrCount.indexOf(this.attrList[pindex].attributeProperties[cindex].swatchName);
      this.attrList[pindex].setAttrCount.splice(eleInd, 1);
    }
    if (getListings) {
      this.getPropertyListings();
    }
  }
 
  checkReadOnly(): boolean {
    const readonly: boolean = this.selectedProperty && ([1, 2, 3].includes(this.selectedProperty.status));
    return readonly;
  }
  selectModule(module: any): void {
    // alert(JSON.stringify(module.moduleName))
    // this.lookupModel.setSelectedModuleId(module.moduleId)
    this.selectedModule = module;

    this.cat.setValue("");
    //this.selectedCategory ? this.selectedCategory.subCategory = [] : "";
    this.selectedCategory = "";
    this.selectedSubCats = [];
    //this.selectedCategory.subCategory.filter(item=>{ item.isSelected = false; })
    this.lookupModel.setModule(module);
    this.getCategories();
    //this.messageService.sendMessage(new Message(BUS_EVENTS.MODULE_CHANGE, module.moduleId));
  }
  getAttributeFilterValues(): any[] {
    let attributeFil = [];
    this.selAttributeProperty = [];
    //this.selectedAttribute = this.queryParams.attribute;
    this.attrList.forEach(attr => {
      let attributeList = [];
      attr.attributeProperties.forEach(prop => {
        if (prop.isSelected) {
          // alert("getting here");
          attributeList.push(prop.propertyId);
          this.selAttributeProperty.push(prop.propertyId);
          //this.selectedAttribute.push(prop.propertyId);
        }
      });
      if (attributeList.length > 0) {
        const newAttr = {
          attribute: attributeList
        };
        attributeFil.push(newAttr);
      }
    });
    return attributeFil;
  }
  getCategories(): void {
    // alert("coming ino get Categories");
    this.attrList = [];
    if (this.selectedModule) {
      this.rsbService.getActiveCategories(this.selectedModule.moduleId).subscribe((rsp) => {
        if (rsp.statusCode === 0 && rsp.contents) {
          this.categoryList = rsp.contents;
          // alert("category list in getcategories"+JSON.stringify(this.categoryList))
          this.lookupModel.setCategoryList(this.categoryList);
          this.typePG = false;
          if (this.selectedModule?.altModuleName?.toUpperCase().includes("PG")) {
            this.typePG = true;
            this.selectedCategory = rsp.contents[0];
            this.pgSubCatOpen(this.selectedCategory);
            this.getBasicAttributesWithAttributeName();
            //this.selectedCategory = this.categoryList[0];
          } else {
          this.selectedCategory = rsp.contents[0];
          this.subCatOpen(this.selectedCategory);
          }
          this.categoryList[0]["isSelected"] = true;
          // const list = this.categoryList.map((item => {
          //   item.subCategory = item.subCategory.map(subCat => {
          //     subCat.categoryId = item.categoryId;
          //     return subCat;
          //   });
          //   return item.subCategory;
          // }));
          // this.subCatFullList = list.concat.apply([], list);
        } else {
          this.categoryList = [];
          this.subCatFullList = [];
        }
      });
    } else {
      this.categoryList = [];
      this.subCatFullList = [];
    }

  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown-menu') && !target.closest('.dropdown-toggle')) {
      this.closeDropdown(); 
    }
  }
  get cat() { return this.searchForm.get('cat'); }
  get beds() { return this.searchForm.get('beds'); }
  get subCat() { return this.searchForm.get('subCat'); }
  get city() { return this.searchForm.get('city'); }
  get cityAuto() { return this.searchForm.get('cityAuto'); }


}