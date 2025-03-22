import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RentTableListComponent } from '../../Rent/rent-table-list/rent-table-list.component';
import { PgHostelListComponent } from '../../PG-hostels/pg-hostel-list/pg-hostel-list.component';
import { MyPropertiesModuleRoutingModule,myPrpetiesRoute } from './my-properties-module-routing.module';


@NgModule({
  declarations: [
    myPrpetiesRoute,
    RentTableListComponent,
    PgHostelListComponent
  ],
  imports: [
    CommonModule,
    MyPropertiesModuleRoutingModule
  ]
})
export class MyPropertiesModuleModule { }
