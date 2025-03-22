import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PropertyModulesComponent } from '../../vendor/property-modules/property-modules.component';
import { AddRentComponent } from '../../Rent/add-rent/add-rent.component';
import { RentPostLocationComponent } from '../../Rent/rent-post-location/rent-post-location.component';
import { RentPostDetailsComponent } from '../../Rent/rent-post-details/rent-post-details.component';
import { RentPostFeaturesComponent } from '../../Rent/rent-post-features/rent-post-features.component';
import { RentPostGalleryComponent } from '../../Rent/rent-post-gallery/rent-post-gallery.component';
import { RentPropertyHighlightsComponent } from '../../Rent/rent-property-highlights/rent-property-highlights.component';
import { RentPropertyLocationHighlightsComponent } from '../../Rent/rent-property-location-highlights/rent-property-location-highlights.component';
import { RentPostPublishComponent } from '../../Rent/rent-post-publish/rent-post-publish.component';
import { RentSidebarComponent } from '../../Rent/rent-sidebar/rent-sidebar.component';
import { RentPostVideoComponent } from '../../Rent/rent-post-video/rent-post-video.component';

const routes: Routes = [
  {
    path: 'propertyModules',
    component:PropertyModulesComponent
  }, 
  {
    path: 'addRent/:propertyName',
    component:AddRentComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PostPropertyModuleRoutingModule { }
export const postPropertyRoutes=[PropertyModulesComponent,
  AddRentComponent,
  
  RentPostLocationComponent,
  RentPostDetailsComponent,
  RentPostFeaturesComponent,
  RentPostGalleryComponent,
  RentPostVideoComponent,
  RentPropertyHighlightsComponent,
  RentPropertyLocationHighlightsComponent,
  RentPostPublishComponent,

]
