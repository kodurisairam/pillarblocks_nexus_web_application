import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { MyTeamRoutingModule,myTeamRoute } from './my-team-routing.module';

console.log("called module my team")
@NgModule({
  declarations: [
    myTeamRoute
  ],
  imports: [
    CommonModule,
    MyTeamRoutingModule,
    FormsModule,
    NgxPaginationModule,

  ]
})
export class MyTeamModule { }
