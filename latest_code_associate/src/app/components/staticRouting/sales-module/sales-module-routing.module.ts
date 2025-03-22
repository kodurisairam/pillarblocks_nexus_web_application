import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SalesComponent } from '../../vendor/sales/sales.component';
import { MbSaleComponent } from '../../mobile-layout-components/mb-sale/mb-sale.component';

const routes: Routes = [
  {
    path:'',
    component:SalesComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SalesModuleRoutingModule { }
export const salesModuleRouting=[SalesComponent,
  MbSaleComponent,

]
