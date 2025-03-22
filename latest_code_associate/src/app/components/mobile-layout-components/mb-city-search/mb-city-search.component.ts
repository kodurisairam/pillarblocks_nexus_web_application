import { Component, OnInit, ViewChild, ElementRef, NgZone, ChangeDetectorRef  } from '@angular/core';
import { MapsAPILoader } from '@agm/core';
import { RsbLookupModel } from 'src/app/common/model/rsb-lookup.model';
import { Router } from '@angular/router';
import { FormControl } from '@angular/forms';
import { RsbService } from 'src/app/service/rsb.service';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-mb-city-search',
  templateUrl: './mb-city-search.component.html',
  styleUrls: ['./mb-city-search.component.css']
})
export class MbCitySearchComponent implements OnInit {
  citySearch = new FormControl('');
  selectedLocation: string;
  fullCity = {
    cityName: '',
    cityBounds: {},
    zip: '',
    macroCity: '',
    lat: 0,
    long: 0
  };
  cities: Array<any> = [];
  // nearbyPlaceslist: Array<any> =[];
  changeCity:boolean=true;
  private geoCoder;
  private mainCityAutocomplete: any;
  private requestCityPlace :any;
  private cityInput:ElementRef;
  private cityList: Subscription;
  @ViewChild('cityInput') set getCityEle(cityElement: ElementRef) {
    if(this.changeCity){
    this.cityInput = cityElement;
    let latlang;
    if (this.cityInput && this.lookupModel.selectedCountry && this.lookupModel.isBrowser) {
      if (!this.cities.length) {
        this.cityList = this.lookupModel.cities$.subscribe((array) => {
          if(this.changeCity){
          //console.log(array)
           this.cities = array;
           this.change.detectChanges();
         if(array.length){
           this.fullCity = array.length>1 ? array[array.length-1] : array[0];
         }else{
           let obj = this.lookupModel.getCurrentLocation();
           latlang = { lat: obj.latitude, lng: obj.longitude };
           this.fullCity = {
             cityName: obj.city,
             macroCity: obj.city,
             cityBounds: "",
             zip: obj.zip,
             lat: obj.latitude,
             long: obj.longitude,
           };
           //this.getCityAddress(latlang,true);
         }
         this.requestCityPlace = {
          componentRestrictions: {
            country: this.lookupModel.selectedCountry.twoDigitCountryCode,
          },
          types: ['(cities)'],
        }
          this.mainCityAutocomplete = new google.maps.places.Autocomplete(this.cityInput.nativeElement, this.requestCityPlace);
          this.mainCityAutocomplete.addListener('place_changed', this.changeMainCityEvent);
          this.getCityAddress(latlang);
      }
         });
        // let obj = this.lookupModel.getCurrentLocation();
        // let latlang = { lat: obj.latitude, lng: obj.longitude };
        // this.fullCity.cityName = obj.city;
        // this.requestCityPlace = {
        //   componentRestrictions: {
        //     country: this.lookupModel.selectedCountry.twoDigitCountryCode,
        //   },
        //   types: ['(cities)'],
        // }
        // this.mainCityAutocomplete = new google.maps.places.Autocomplete(this.cityInput.nativeElement, this.requestCityPlace);
        // this.mainCityAutocomplete.addListener('place_changed', this.changeMainCityEvent);
        // this.getCityAddress(latlang);
      }
    }
  }
  }
  constructor(
    private mapsAPILoader: MapsAPILoader,
    private ngZone: NgZone,
    private lookupModel:RsbLookupModel,
    private router:Router,
    private rsbService: RsbService,
    private change : ChangeDetectorRef 
  ) { 
    this.mapsAPILoader.load().then(() => {
      this.geoCoder = new google.maps.Geocoder;
    });
  }
  ngOnInit(): void {}
  clearSearchEle(index: number):void {
    debugger;
    this.changeCity = false;
    this.cities.splice(index, 1);
    this.change.detectChanges();
    this.lookupModel.removeItem(index);
    this.lookupModel.setArray([this.cities]);
    this.cityInput.nativeElement.disabled = null;
  }
  changeMainCityEvent = (): void => {
    let place: google.maps.places.PlaceResult = this.mainCityAutocomplete.getPlace();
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
      this.citySearch.setValue("");
    }
    this.getCityAddress({ lat: place.geometry.location.lat(), lng: place.geometry.location.lng() },true);
  }
  
  getCityAddress(latLng: { lat: number, lng: number }, loadCity: boolean = false) {
    debugger;
    this.geoCoder.geocode({ 'location': latLng }, (results, status) => {
      if (status === 'OK') {
        const postAddress = results.find(item => item.types.indexOf("locality") !== -1); //'postal_code'
        const postAddresspin = results.find(item => item.types.indexOf("postal_code") !== -1);
        if (postAddress) {
          this.fullCity.macroCity = postAddress.address_components[2].long_name;
          const city = postAddress.address_components.find(comp => comp.types.indexOf('locality') !== -1);
          if (city && loadCity) {
            this.fullCity.cityName = city.long_name;
            this.fullCity.cityBounds = postAddress.geometry.viewport;
          }
          const postalCode = postAddresspin.address_components.find(comp => comp.types.indexOf('postal_code') !== -1);
          if (postalCode) {
            this.fullCity.zip = postalCode.long_name;
            this.cities.length ? this.cities[this.cities.length - 1].zip = postalCode.long_name : "";
          }
          if (!this.cities.length) {
            this.fullCity.lat = latLng.lat;
            this.fullCity.long = latLng.lng;
            this.fullCity.cityBounds = postAddress.geometry.viewport;
            this.cities.push(this.fullCity);
            this.change.detectChanges();
            this.lookupModel.addItem(this.fullCity);
            this.lookupModel.setArray(this.cities);
            this.cityInput.nativeElement.disabled = "disabled";
            this.lookupModel.setCity(this.fullCity);
          }
        }
      }
    });
  }
  
  backToLocalitySearch():void{
   // this.lookupModel.setArray(this.cities);
   if(this.cities.length){
    this.router.navigate(['/search/add-more-locations'])
   }
  }

}