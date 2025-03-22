import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddPlotAndLandComponent } from '../../plot-and-land-in-propery-modules/add-plot-and-land/add-plot-and-land.component';
import { PlotPostLocationComponent } from '../../plot-and-land-in-propery-modules/plot-post-location/plot-post-location.component';
import { PlotPostDetailsComponent } from '../../plot-and-land-in-propery-modules/plot-post-details/plot-post-details.component';
import { PlotPostFeaturesComponent } from '../../plot-and-land-in-propery-modules/plot-post-features/plot-post-features.component';
import { PlotPostGalleryComponent } from '../../plot-and-land-in-propery-modules/plot-post-gallery/plot-post-gallery.component';
import { PlotPropertyHighlightsComponent } from '../../plot-and-land-in-propery-modules/plot-property-highlights/plot-property-highlights.component';
import { PlotPropertyLocationHighlightsComponent } from '../../plot-and-land-in-propery-modules/plot-property-location-highlights/plot-property-location-highlights.component';
import { PlotPublishComponent } from '../../plot-and-land-in-propery-modules/plot-publish/plot-publish.component';
import { PlotUploadVideoComponent } from '../../plot-and-land-in-propery-modules/plot-upload-video/plot-upload-video.component';

const routes: Routes = [
  {
    path: 'Add-plot-And-Land/:propertyName',
    component:AddPlotAndLandComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PostPlotAndLandModuleRoutingModule { }
export const plotAndLandRoute=[AddPlotAndLandComponent,
  PlotPostLocationComponent,
  PlotPostDetailsComponent,
  PlotPostFeaturesComponent,
  PlotPostGalleryComponent,
  PlotUploadVideoComponent,
  PlotPropertyHighlightsComponent,
  PlotPropertyLocationHighlightsComponent,
  PlotPublishComponent
]
