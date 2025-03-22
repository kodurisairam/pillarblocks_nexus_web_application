import { path } from '@angular-devkit/core';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MyTeamComponent } from '../../associates/my-team/my-team.component';
import { MbMyTeamComponent } from '../../mobile-layout-components/mb-my-team/mb-my-team.component';

const routes: Routes = [
{
  path:'',
  component:MyTeamComponent
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MyTeamRoutingModule { }
export const myTeamRoute=[MyTeamComponent,
  MbMyTeamComponent,

]
