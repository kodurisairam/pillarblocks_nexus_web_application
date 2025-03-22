import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ChoosePlanModuleRoutingModule ,choosePlanRoute} from './choose-plan-module-routing.module';


@NgModule({
  declarations: [
    choosePlanRoute
  ],
  imports: [
    CommonModule,
    ChoosePlanModuleRoutingModule
  ]
})
export class ChoosePlanModuleModule { }
