import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SearchPropertiesComponent } from '../../associates/search-properties/search-properties.component';
import { PropertyListingsComponent } from '../../property-listings/property-listings.component';
import { ProjectListingsComponent } from '../../project-listings/project-listings.component';
import { PgListingsComponent } from '../../pg-listings/pg-listings.component';
import { BuyListingsComponent } from '../../buy-listings/buy-listings.component';
import { SharePopUpComponent } from '../../share-pop-up/share-pop-up.component';
import { SignupPopupComponent } from '../../signup-popup/signup-popup.component';
import { RequestSiteVisitPopupComponent } from '../../request-site-visit-popup/request-site-visit-popup.component';
import { MbSearchPropertiesComponent } from '../../mobile-layout-components/mb-search-properties/mb-search-properties.component';
import { MbSearchPropertyPage1Component } from '../../mobile-layout-components/mb-search-property-page1/mb-search-property-page1.component';
import { MbAddMoreLocationPageComponent } from '../../mobile-layout-components/mb-add-more-location-page/mb-add-more-location-page.component';
import { MbPropertyListingsComponent } from '../../mobile-layout-components/mb-property-listings/mb-property-listings.component';
import { PlotAndLandListingsComponent } from '../../plot-and-land-listings/plot-and-land-listings.component';
import { DateTimePickerComponent } from '../../date-time-picker/date-time-picker.component';
import { PropertyDetailsComponent } from 'src/app/property-details/property-details.component';
import { ProjectDescriptionComponent } from 'src/app/project-description/project-description.component';
import { LoginpopupComponent } from '../../loginpopup/loginpopup.component';
import { PgDescriptionComponent } from 'src/app/pg-description/pg-description.component';
import { MbCitySearchComponent } from '../../mobile-layout-components/mb-city-search/mb-city-search.component';

const routes: Routes = [
  {
    path:'searchProp',
    component:SearchPropertiesComponent
  },
  {
    path: 'listings/:location/:type',
    component: PropertyListingsComponent
  },
  {
    path: 'project/:location/:type',
    component:ProjectListingsComponent
  },
  {
    path: 'plot/:location/:type',
    component:PlotAndLandListingsComponent
  },
  {
    path: 'buy/:location/:type',
    component:BuyListingsComponent
  },
  {
    path: 'pg/:location',
    component:PgListingsComponent
  },
  {
    path:'search-prop-page1',
    component:MbSearchPropertyPage1Component
  },
  {
    path:'add-more-locations',
    component:MbAddMoreLocationPageComponent
  },

  {
    path:'add-city-search',
    component:MbCitySearchComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SearchPropertiesModuleRoutingModule { }
export const searchPropertyRouting=[SearchPropertiesComponent,
    PropertyListingsComponent,
    ProjectListingsComponent,
    PgListingsComponent,
    BuyListingsComponent,
    SharePopUpComponent,
    SignupPopupComponent,
    RequestSiteVisitPopupComponent,
    MbSearchPropertiesComponent,
    MbSearchPropertyPage1Component,
    MbAddMoreLocationPageComponent,
    MbPropertyListingsComponent,
    PlotAndLandListingsComponent,
    MbCitySearchComponent,
    DateTimePickerComponent,
    LoginpopupComponent,
    
]
