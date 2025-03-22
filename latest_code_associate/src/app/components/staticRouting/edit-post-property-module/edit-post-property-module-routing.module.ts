import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { EditAddRentComponent } from '../../EDIT-RENT-PROPERTIES/edit-add-rent/edit-add-rent.component';
import { EditRentPostLocationComponent } from '../../EDIT-RENT-PROPERTIES/edit-rent-post-location/edit-rent-post-location.component';
import { EditRentPostDetailsComponent } from '../../EDIT-RENT-PROPERTIES/edit-rent-post-details/edit-rent-post-details.component';
import { EditRentPostFeaturesComponent } from '../../EDIT-RENT-PROPERTIES/edit-rent-post-features/edit-rent-post-features.component';
import { EditRentPostGalleryComponent } from '../../EDIT-RENT-PROPERTIES/edit-rent-post-gallery/edit-rent-post-gallery.component';
import { EditRentPostVideoComponent } from '../../EDIT-RENT-PROPERTIES/edit-rent-post-video/edit-rent-post-video.component';
import { EditRentPropertyHighlightsComponent } from '../../EDIT-RENT-PROPERTIES/edit-rent-property-highlights/edit-rent-property-highlights.component';
import { EditRentPropertyLocationHighlightsComponent } from '../../EDIT-RENT-PROPERTIES/edit-rent-property-location-highlights/edit-rent-property-location-highlights.component';
import { EditRentPostPublishComponent } from '../../EDIT-RENT-PROPERTIES/edit-rent-post-publish/edit-rent-post-publish.component';

const routes: Routes = [
    {
      path: 'Edit-AddRent/:propertyName',
      component:EditAddRentComponent
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EditPostPropertyModuleRoutingModule { }
export const editPostPropertyRoutes=[
    EditAddRentComponent,
    EditRentPostLocationComponent,
    EditRentPostDetailsComponent,
    EditRentPostFeaturesComponent,
    EditRentPostGalleryComponent,
    EditRentPostVideoComponent,
    EditRentPropertyHighlightsComponent,
    EditRentPropertyLocationHighlightsComponent,
    EditRentPostPublishComponent


]
