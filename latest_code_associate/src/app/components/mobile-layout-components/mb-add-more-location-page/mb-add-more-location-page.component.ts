import { Component, OnInit, ViewChild, ElementRef, NgZone, ChangeDetectorRef  } from '@angular/core';
import { MapsAPILoader } from '@agm/core';
import { RsbLookupModel } from 'src/app/common/model/rsb-lookup.model';
import { Router } from '@angular/router';
import { FormControl } from '@angular/forms';
import { RsbService } from 'src/app/service/rsb.service';
import { Subscription } from 'rxjs';
import { tap } from 'rxjs/operators';
@Component({
  selector: 'app-mb-add-more-location-page',
  templateUrl: './mb-add-more-location-page.component.html',
  styleUrls: ['./mb-add-more-location-page.component.css']
})
export class MbAddMoreLocationPageComponent implements OnInit {
  
   //@ViewChild('location-Input') locationInput: ElementRef;
   localitySearch = new FormControl('');
   //citySearch = new FormControl('');
   selectedLocation: string;
   fullCity = {
     cityName: '',
     cityBounds: {},
     zip: '',
     macroCity: '',
     lat: 0,
     long: 0
   };
   selectedCity:any;
   cities: Array<any> = [];
   private cityList: Subscription;
   cityName:any;
   private nearbyRequest:Subscription;
   nearbyPlaceslist: Array<any> =[];
   searchText:string = "";
   //changeCity:boolean=true;
   private geoCoder;
   private cityAutocomplete: any;
   private requestPlace: any;
   private locationInput: ElementRef;
   @ViewChild('locationInput') set getLocalityEle(cityElement: ElementRef) {
    // if(this.changeCity){
     this.locationInput = cityElement;
     if (this.locationInput && this.lookupModel.selectedCountry && this.lookupModel.isBrowser) {
       if (!this.cities.length) {
         this.cityList = this.lookupModel.cities$.subscribe((array) => {
          // if(this.changeCity){
           this.cities = array;
           if(array.length){
           this.change.detectChanges();
           this.fullCity = array.length>1 ? array[array.length-1] : array[0];
           this.selectedCity = this.fullCity;
           this.requestPlace = {
             componentRestrictions: {
               country: this.lookupModel.selectedCountry.twoDigitCountryCode,
             },
             types: ["geocode"],
             bounds: array[0].cityBounds, 
             strictBounds: true 
           }
           this.cityAutocomplete = new google.maps.places.Autocomplete(this.locationInput.nativeElement, this.requestPlace);
           this.cityAutocomplete.addListener('place_changed', this.changeEvent);
           this.getNearbyPlaces();
         }else{
           let obj = this.lookupModel.getCurrentLocation();
           let latlang = { lat: obj.latitude, lng: obj.longitude };
           this.fullCity = {
             cityName: obj.city,
             macroCity: obj.city,
             cityBounds: "",
             zip: obj.zip,
             lat: obj.latitude,
             long: obj.longitude,
           };
           let namecity=this.fullCity.cityName;
           this.getAddress(latlang,{name:namecity},true,false);
         }
         },
         (error) => {
           console.error('Error occurred:', error);
         });
       }
     }
  // }
   }
   // private mainCityAutocomplete: any;
   // private requestCityPlace :any;
   // private cityInput:ElementRef;
   // @ViewChild('cityInput') set getCityEle(cityElement: ElementRef) {
   //   if(this.changeCity){
   //   this.cityInput = cityElement;
   //   if (this.cityInput && this.lookupModel.selectedCountry && this.lookupModel.isBrowser) {
   //     if (!this.cities.length) {
   //       let obj = this.lookupModel.getCurrentLocation();
   //       let latlang = { lat: obj.latitude, lng: obj.longitude };
   //       this.fullCity.cityName = obj.city;
   //       this.requestCityPlace = {
   //         componentRestrictions: {
   //           country: this.lookupModel.selectedCountry.twoDigitCountryCode,
   //         },
   //         types: ['(cities)'],
   //         //bounds: this.cities.length ? this.cityBounds : [], //no need
   //         //strictBounds: true //no need
   //       }
   //         this.mainCityAutocomplete = new google.maps.places.Autocomplete(this.cityInput.nativeElement, this.requestCityPlace);
   //         this.cityInput.nativeElement.disabled="disabled";
   //         this.mainCityAutocomplete.addListener('place_changed', this.changeMainCityEvent);
   //         //this.getAddress(latlang);
   //     }
   //   }
   // }
   // }
   constructor(
     private mapsAPILoader: MapsAPILoader,
     private ngZone: NgZone,
     private lookupModel:RsbLookupModel,
     private router:Router,
     private rsbService: RsbService,
     private change : ChangeDetectorRef 
   ) { 
    //  this.mapsAPILoader.load().then(() => {
    //    this.geoCoder = new google.maps.Geocoder;
    //  });
    this.mapsAPILoader.load().then(() => {
      if (google && google.maps) {
        this.geoCoder = new google.maps.Geocoder();
      } else {
        console.error('Google Maps API not loaded properly.');
      }
    });
   }
   ngOnInit(): void {}
   // removeMainCity():void{
   //   var count = this.cities.length;
   //   this.changeCity=false;
   //   for(var i=count-1;i>=0;i--){
   //     this.cities.splice(i, 1);
   //     this.change.detectChanges();
   //     this.lookupModel.removeItem(i);
   //   }
   //   this.cityInput.nativeElement.disabled=null;
   //   this.locationInput.nativeElement.disabled="disabled";
   // }
   // changeMainCityEvent = (): void => {
   //   let place: google.maps.places.PlaceResult = this.mainCityAutocomplete.getPlace();
   //   if (!place || place.geometry === undefined || place.geometry === null) {
   //     return;
   //   }
   //   if (place.geometry && place.geometry.location) {
   //     let viewport = place.geometry.viewport;
   //     this.fullCity = {
   //       cityName: place.name,
   //       macroCity: place.address_components[1].long_name,
   //       cityBounds: place.geometry.viewport,
   //       zip: '',
   //       lat: place.geometry.location.lat(),
   //       long: place.geometry.location.lng(),
   //     }
   //     this.citySearch.setValue("");
   //     this.locationInput.nativeElement.disabled=null;
   //   }
   //   this.getCityAddress({ lat: place.geometry.location.lat(), lng: place.geometry.location.lng() },true);
   // }
   changeEvent = (): void => {
     let place: google.maps.places.PlaceResult = this.cityAutocomplete.getPlace();
     if (!place || place.geometry === undefined || place.geometry === null) {
       return;
     }
     if (place.geometry && place.geometry.location) {
       let viewport = place.geometry.viewport;
       this.selectedLocation = place.name;
       this.fullCity = {
         cityName: place.name,
         macroCity: place.address_components[1].long_name|| '',
         cityBounds: place.geometry.viewport,
         zip: '',
         lat: place.geometry.location.lat(),
         long: place.geometry.location.lng(),
       }
  
       this.lookupModel.setSelectedAddMoreCity(this.selectedLocation);
       this.localitySearch.setValue("");
     }
     this.getAddress({ lat: place.geometry.location.lat(), lng: place.geometry.location.lng() },{name:this.fullCity.cityName},false,false);
   }
   getAddress(latLng: { lat: number, lng: number },namecit:{name:string}, loadCity: boolean = false,nearBy:boolean=false) {
    this.geoCoder.geocode({ 'location': latLng }, (results, status) => {
      if (status === 'OK') {
         let postAddress;
         if(!nearBy){
          postAddress = results.find(item => item.types.indexOf("locality") !== -1);  //'postal_code'
       } else {
          postAddress = results.find(item => item.types.indexOf("sublocality_level_1") !== -1) //'postal_code'
          this.fullCity = {
           cityName:namecit.name,
           macroCity:namecit.name,
           cityBounds: postAddress.geometry.viewport,
           zip: '',
           lat: postAddress.geometry.location.lat(),
           long: postAddress.geometry.location.lng(),
         }
         }
         const postAddresspin = results.find(item => item.types.indexOf("postal_code") !== -1);
         if (postAddress) {
           !nearBy ? this.fullCity.macroCity = postAddress.address_components[2].long_name: "";         
           const city = postAddress.address_components.find(comp => comp.types.indexOf('locality') !== -1);
           if (city && loadCity) {
             this.fullCity.cityName = city.long_name;
             this.fullCity.cityBounds = postAddress.geometry.viewport;
           }
           const postalCode = postAddresspin.address_components.find(comp => comp.types.indexOf('postal_code') !== -1);
           if (postalCode) {
             this.fullCity.zip = postalCode.long_name;
            // this.cities.length ? this.cities[this.cities.length - 1].zip = postalCode.long_name : "";
           }
           this.cities.push(this.fullCity);
           this.change.detectChanges();
           this.lookupModel.addItem(this.fullCity);
           if(this.cities.length==1){
           this.selectedCity = this.fullCity;
           this.requestPlace = {
             componentRestrictions: {
               country: this.lookupModel.selectedCountry.twoDigitCountryCode,
             },
             types: ["geocode"],
             bounds: postAddress.geometry.viewport, 
             strictBounds: true 
           }
           this.cityAutocomplete = new google.maps.places.Autocomplete(this.locationInput.nativeElement, this.requestPlace);
           this.cityAutocomplete.addListener('place_changed', this.changeEvent);
             }
           }
         if (this.cities.length == 4) {
           this.locationInput.nativeElement.disabled = "disabled";
         }
         this.getNearbyPlaces();
       }
     });
   }
 
   // getCityAddress(latLng: { lat: number, lng: number }, loadCity: boolean = false) {
   //   debugger;
   //   this.geoCoder.geocode({ 'location': latLng }, (results, status) => {
   //     if (status === 'OK') {
   //       const postAddress = results.find(item => item.types.indexOf("locality") !== -1); //'postal_code'
   //       const postAddresspin = results.find(item => item.types.indexOf("postal_code") !== -1);
   //       if (postAddress) {
   //         this.fullCity.macroCity = postAddress.address_components[2].long_name;
   //         const city = postAddress.address_components.find(comp => comp.types.indexOf('locality') !== -1);
   //         if (city && loadCity) {
   //           this.fullCity.cityName = city.long_name;
   //           this.fullCity.cityBounds = postAddress.geometry.viewport;
   //         }
   //         const postalCode = postAddresspin.address_components.find(comp => comp.types.indexOf('postal_code') !== -1);
   //         if (postalCode) {
   //           this.fullCity.zip = postalCode.long_name;
   //           this.cities.length ? this.cities[this.cities.length - 1].zip = postalCode.long_name : "";
   //         }
   //         if (!this.cities.length) {
   //           this.fullCity.lat = latLng.lat;
   //           this.fullCity.long = latLng.lng;
   //           this.fullCity.cityBounds = postAddress.geometry.viewport;
   //           this.cities.push(this.fullCity);
   //           this.change.detectChanges();
   //           this.lookupModel.addItem(this.fullCity);
   //           this.cityInput.nativeElement.disabled = "disabled";
   //           this.locationInput.nativeElement.disabled = null;
   //           this.cityAutocomplete.unbind("bounds");
   //           this.cityAutocomplete.setTypes(["geocode"]);
   //           this.cityAutocomplete.setBounds(this.fullCity.cityBounds);
   //           this.cityAutocomplete.setOptions({
   //             strictBounds: true,
   //             //radius: '10000'
   //           });
   //           this.lookupModel.setCity(this.fullCity);
   //         }
   //       }
   //       this.getNearbyPlaces();
   //     }
   //   });
   // }
   
   backToCitySearch():void{
     this.router.navigate(['/search/search-prop-page1'])
   }
   goToCitySearch():void{
     var count = this.cities.length;
     for(var i=count-1;i>=1;i--){
       this.cities.splice(i, 1);
       this.change.detectChanges();
       this.lookupModel.removeItem(i);
     }
     this.lookupModel.setArray(this.cities);
     //this.lookupModel.completeCities();
     this.router.navigate(['/search/add-city-search'])
   }
   clearSearchEle(index: number):void {
     debugger;
     this.cities.splice(index, 1);
     this.change.detectChanges();
     this.lookupModel.removeItem(index);
     this.searchText = this.cities[0].cityName;
     this.locationInput.nativeElement.disabled = null;
   }
   addNearbyIntoLocality(index:number,item:any):void{
  //  alert(JSON.stringify(item.name))
     this.getAddress({ lat: this.nearbyPlaceslist[index].lat, lng: this.nearbyPlaceslist[index].lon },{name:item.name},false,true);
    }
   getNearbyPlaces():void{
     const args = {
       cities: [
     {
       "lat": this.fullCity.lat,
       "long": this.fullCity.long,
       "cityName": this.fullCity.cityName
     }
   ]
     }
     this.nearbyRequest = this.rsbService.fetchNearByLocations(args).subscribe((rsp) => {
       if (rsp.statusCode === 0) {
         this.nearbyPlaceslist = rsp.contents;
         this.change.detectChanges();
       }
 
     })
 
   }
 
   ngDestroy():void{
     this.cityList.unsubscribe();
     this.nearbyRequest.unsubscribe();
   }
 }
