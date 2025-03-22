import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SearchPropertiesModuleRoutingModule,searchPropertyRouting} from './search-properties-module-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import {ShareButtonsModule} from 'ngx-sharebuttons/buttons';
import {ShareIconsModule} from 'ngx-sharebuttons/icons';
import { ToastrModule } from 'ngx-toastr';
import { ImageCropperModule } from 'ngx-image-cropper';
import { OwlModule } from 'ngx-owl-carousel';
import { AgmCoreModule } from '@agm/core';
import { NguCarouselModule } from '@ngu/carousel';
import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';


@NgModule({
  declarations: [
    searchPropertyRouting
  ],
  imports: [
    CommonModule,
    SearchPropertiesModuleRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    NgbModalModule,
    ShareButtonsModule.withConfig({
      debug:true
    }),
    ToastrModule.forRoot({
      // positionClass: 'toast-bottom-right',
      positionClass: 'toast-top-right',

      timeOut: 10000
    }),
    AgmCoreModule.forRoot({
      apiKey: 'AIzaSyDWb9Xof86boGQouKT9E4hv0ipuu7LyQJM',
      libraries: ['places']
    }),
    ShareIconsModule,
    NguCarouselModule,
    ImageCropperModule,
    OwlModule,
    NgxIntlTelInputModule,
    NgxPaginationModule,
    NgbModule,

  ]
  
})
export class SearchPropertiesModuleModule { }
