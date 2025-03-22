import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PostPropertyComponent } from '../../vendor/post-property/post-property.component';
import { PostLocationComponent } from '../../vendor/post-location/post-location.component';
import { PostDetailsComponent } from '../../vendor/post-details/post-details.component';
import { PostFeaturesComponent } from '../../vendor/post-features/post-features.component';
import { PostGalleryComponent } from '../../vendor/post-gallery/post-gallery.component';
import { FloorplanComponent } from '../../vendor/floorplan/floorplan.component';
import { PropertyhighlightsComponent } from '../../vendor/propertyhighlights/propertyhighlights.component';
import { PropertylocationComponent } from '../../vendor/propertylocation/propertylocation.component';
import { SpecificationsComponent } from '../../vendor/specifications/specifications.component';
import { PostPublishComponent } from '../../vendor/post-publish/post-publish.component';
import { PostUploadVideoComponent } from '../../vendor/post-upload-video/post-upload-video.component';

const routes: Routes = [
  {
    path: 'post-property/:propertyName',
    // canActivate:[AuthGuard],
    component: PostPropertyComponent
  }, 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PostHomesCommercialModuleRoutingModule { }
export const postHomesAndCommercialRoutes=[PostPropertyComponent,
  PostLocationComponent,
  PostDetailsComponent,
  PostFeaturesComponent,
  PostGalleryComponent,
  PostUploadVideoComponent,
  FloorplanComponent,
  PropertyhighlightsComponent,
  PropertylocationComponent,
  SpecificationsComponent,
  PostPublishComponent,

]
