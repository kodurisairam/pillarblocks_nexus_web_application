import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { DashboardModuleRoutingModule,dashboardRoute} from './dashboard-module-routing.module';

@NgModule({
  declarations: [
    dashboardRoute
  ],
  imports: [
    CommonModule,
    DashboardModuleRoutingModule,
    FormsModule,
    ReactiveFormsModule,
  ]
})
export class DashboardModuleModule { }
