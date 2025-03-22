import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SupportHelpComponent } from '../../support-help/support-help.component';
import { MbSupportAndHelpComponent } from '../../mobile-layout-components/mb-support-and-help/mb-support-and-help.component';

const routes: Routes = [
  {
    path:'',
    component:SupportHelpComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SupportModuleRoutingModule { }
export const supportRoute=[SupportHelpComponent,
  MbSupportAndHelpComponent,
  

]
