import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MyPropertiesComponent } from '../../vendor/my-properties/my-properties.component';
import { MbMyPropertiesComponent } from '../../mobile-layout-components/mb-my-properties/mb-my-properties.component';

const routes: Routes = [
  {
    path:'',
    component:MyPropertiesComponent
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MyPropertiesModuleRoutingModule { }
export const myPrpetiesRoute=[MyPropertiesComponent,MbMyPropertiesComponent]
