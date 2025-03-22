import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ChoosePlanComponent } from '../../associates/choose-plan/choose-plan.component';
import { MbChoosePlansComponent } from '../../mobile-layout-components/mb-choose-plans/mb-choose-plans.component';

const routes: Routes = [
  {
    path:'',
    component:ChoosePlanComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChoosePlanModuleRoutingModule { }
export const choosePlanRoute=[ChoosePlanComponent,
  MbChoosePlansComponent,
]
