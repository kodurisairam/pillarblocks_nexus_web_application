import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MyFranchiseComponent } from '../../my-franchise/my-franchise.component';

const routes: Routes = [
  {
    path:'',
    component:MyFranchiseComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MyFranchiseModuleRoutingModule { }
export const myFranchiseRouting=[MyFranchiseComponent]
