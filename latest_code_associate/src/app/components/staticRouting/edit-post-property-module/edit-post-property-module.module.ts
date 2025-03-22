import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http'

import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ToastrModule } from 'ngx-toastr';
import { ImageCropperModule } from 'ngx-image-cropper';
import { OwlModule } from 'ngx-owl-carousel';

import { AgmCoreModule } from '@agm/core';
import { NguCarouselModule } from '@ngu/carousel';

import { EditPostPropertyModuleRoutingModule,editPostPropertyRoutes } from './edit-post-property-module-routing.module';


@NgModule({
  declarations: [
    editPostPropertyRoutes
  ],
  imports: [
    CommonModule,
    EditPostPropertyModuleRoutingModule,
    FormsModule,
        HttpClientModule,
        ReactiveFormsModule,
        NgxIntlTelInputModule,
        NgxPaginationModule,
        NgbModule,
        ToastrModule.forRoot({
          // positionClass: 'toast-bottom-right',
          positionClass: 'toast-top-right',
    
          timeOut: 10000
        }),
        ImageCropperModule,
        OwlModule,
        AgmCoreModule.forRoot({
          apiKey: 'AIzaSyDWb9Xof86boGQouKT9E4hv0ipuu7LyQJM',
          libraries: ['places']
        }),
        NguCarouselModule,
    
  ]
})
export class EditPostPropertyModuleModule { }
