import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { MyFranchiseModuleRoutingModule,myFranchiseRouting } from './my-franchise-module-routing.module';


@NgModule({
  declarations: [
    myFranchiseRouting
  ],
  imports: [
    CommonModule,
    MyFranchiseModuleRoutingModule,
     FormsModule,
     NgxPaginationModule,
     ReactiveFormsModule
  ]
})
export class MyFranchiseModuleModule { }
