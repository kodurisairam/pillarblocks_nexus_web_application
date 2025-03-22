import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddPgComponent } from '../../PG-hostels/add-pg/add-pg.component';
import { PgLocationComponent } from '../../PG-hostels/pg-location/pg-location.component';
import { PgInfoComponent } from '../../PG-hostels/pg-info/pg-info.component';
import { AddAttributesCompnentComponent } from '../../PG-hostels/add-attributes-compnent/add-attributes-compnent.component';
import { PgFeauturesComponent } from '../../PG-hostels/pg-feautures/pg-feautures.component';
import { PgGalleryComponent } from '../../PG-hostels/pg-gallery/pg-gallery.component';
import { PgHighightsComponent } from '../../PG-hostels/pg-highights/pg-highights.component';
import { PgLocationHighightsComponent } from '../../PG-hostels/pg-location-highights/pg-location-highights.component';
import { PgPublishComponent } from '../../PG-hostels/pg-publish/pg-publish.component';
import { PgUploadVideoComponent } from '../../PG-hostels/pg-upload-video/pg-upload-video.component';

const routes: Routes = [
  {
    path: 'addPg/:propertyName',
    component:AddPgComponent
  }, 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PostPgHostelsModuleRoutingModule { }
export const pgHostelsModuleRoute = [AddPgComponent,
  PgLocationComponent,
  PgInfoComponent,
  AddAttributesCompnentComponent,
  PgFeauturesComponent,
  PgGalleryComponent,
  PgUploadVideoComponent,
  PgHighightsComponent,
  PgLocationHighightsComponent,
  PgPublishComponent,


]
