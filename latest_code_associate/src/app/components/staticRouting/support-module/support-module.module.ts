import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { SupportModuleRoutingModule,supportRoute } from './support-module-routing.module';


@NgModule({
  declarations: [
    supportRoute
  ],
  imports: [
    CommonModule,
    SupportModuleRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule,
  ]
})
export class SupportModuleModule { }
