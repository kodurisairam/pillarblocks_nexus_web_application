import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PgDescriptionComponent } from 'src/app/pg-description/pg-description.component';
import { ProjectDescriptionComponent } from 'src/app/project-description/project-description.component';
import { PropertyDetailsComponent } from 'src/app/property-details/property-details.component';

const routes: Routes = [
      {
      path: 'property-details/:propertyName',
      component:PropertyDetailsComponent
    },
      {
      path: 'project-description/:propertyName',
      component:ProjectDescriptionComponent
    },
      {
      path: 'pg-description/:propertyName',
      component:PgDescriptionComponent
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SearchDescriptionsModuleRoutingModule { }
export const descriptionsModuleRoutings=[
  PropertyDetailsComponent,
  ProjectDescriptionComponent,
  PgDescriptionComponent
]
