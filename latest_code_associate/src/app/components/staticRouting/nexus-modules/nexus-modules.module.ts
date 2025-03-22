import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { NexusModulesRoutingModule,nexusRoute} from './nexus-modules-routing.module';


@NgModule({
  declarations: [
    nexusRoute

  ],
  imports: [
    CommonModule,
    NexusModulesRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule,
  ]
})
export class NexusModulesModule { }
