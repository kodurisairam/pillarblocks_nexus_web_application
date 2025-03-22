
import { Component, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';
import { NgxPaginationModule } from 'ngx-pagination';
import { ToastrModule } from 'ngx-toastr';
import { ImageCropperModule } from 'ngx-image-cropper';
import { AgmCoreModule } from '@agm/core';
import { NguCarouselModule } from '@ngu/carousel';
import { SharedModule } from 'src/app/shared/shared.module';

import { SearchDescriptionsModuleRoutingModule,descriptionsModuleRoutings} from './search-descriptions-module-routing.module';


@NgModule({
  declarations: [
    descriptionsModuleRoutings
  ],
  imports: [
    CommonModule,
    SearchDescriptionsModuleRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    NgxIntlTelInputModule,
    NgxPaginationModule,
    ImageCropperModule,
    ToastrModule,
    SharedModule,
    AgmCoreModule,
    NguCarouselModule
  ]
})
export class SearchDescriptionsModuleModule { }
