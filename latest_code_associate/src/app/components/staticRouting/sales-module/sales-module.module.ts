import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SalesModuleRoutingModule,salesModuleRouting } from './sales-module-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

@NgModule({
  declarations: [
    salesModuleRouting
  ],
  imports: [
    CommonModule,
    SalesModuleRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule,
  ]
})
export class SalesModuleModule { }
