import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoansComponent } from '../../vendor/loans/loans.component';
import { CibilComponent } from '../../vendor/cibil/cibil.component';
import { ProjectFinanceComponent } from '../../vendor/project-finance/project-finance.component';
import { SolarEnquiryComponent } from '../../vendor/solar-enquiry/solar-enquiry.component';
import { NexusAddonTablesComponent } from '../../nexus-addon-tables/nexus-addon-tables.component';
import { FurnitureEnquiryComponent } from '../../vendor/furniture-enquiry/furniture-enquiry.component';
import { InteriorEnquiryComponent } from '../../vendor/interior-enquiry/interior-enquiry.component';
import { PackersAndMoversEnquiryComponent } from '../../vendor/packers-and-movers-enquiry/packers-and-movers-enquiry.component';
import { CctvComponent } from '../../vendor/cctv/cctv.component';
import { LandSurveyComponent } from '../../vendor/land-survey/land-survey.component';
import { LandFencingComponent } from '../../vendor/land-fencing/land-fencing.component';
import { CreditCardComponent } from '../../vendor/credit-card/credit-card.component';
import { HomeAutomationComponent } from '../../vendor/home-automation/home-automation.component';
import { PropertyInsuranceComponent } from '../../vendor/property-insurance/property-insurance.component';
import { PrefabHomesAndPropertiesComponent } from '../../vendor/prefab-homes-and-properties/prefab-homes-and-properties.component';
import { DronesComponent } from '../../vendor/drones/drones.component';
import { MbCibilComponent } from '../../mobile-layout-components/mb-cibil/mb-cibil.component';
import { MbLoansComponent } from '../../mobile-layout-components/mb-loans/mb-loans.component';
import { MbCctvEnquiryComponent } from '../../mobile-layout-components/mb-cctv-enquiry/mb-cctv-enquiry.component';
import { MbLandSurveyComponent } from '../../mobile-layout-components/mb-land-survey/mb-land-survey.component';
import { MbLandFencingComponent } from '../../mobile-layout-components/mb-land-fencing/mb-land-fencing.component';
import { MbSolarComponent } from '../../mobile-layout-components/mb-solar/mb-solar.component';
const routes: Routes = [
  {
    path: 'loans',
    component: LoansComponent
  },
  {
    path: 'cibil',
    component: CibilComponent
  },
  {
    path: 'projectFinance',
    component: ProjectFinanceComponent
  },
  {
    path: 'solarEnquiry',
    component: SolarEnquiryComponent
  },
  {
    path: 'Furniture-Enquiry',
    component: FurnitureEnquiryComponent
  },
  {
    path: 'Interior-Enquiry',
    component: InteriorEnquiryComponent
  },
  {
    path: 'Packers-And-Movers-Enquiry',
    component: PackersAndMoversEnquiryComponent
  },
  {
    path: 'cctvEnquiry',
    component: CctvComponent
  },
  {
    path: 'land-survey',
    component: LandSurveyComponent
  },
  {
    path: 'land-fencing',
    component: LandFencingComponent
  },
  {
    path: 'Credit-Card',
    component: CreditCardComponent
  },
  {
    path: 'Home-Automation',
    component: HomeAutomationComponent
  },
  {
    path: 'Property-Insurance',
    component: PropertyInsuranceComponent
  },
  {
    path: 'Prefab-Homes-And-Properties',
    component: PrefabHomesAndPropertiesComponent
  },
  {
    path: 'Drones',
    component: DronesComponent
  }
  
  
  
  
  
  
  
  
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NexusModulesRoutingModule { }
export const nexusRoute=[
  LoansComponent,
  CibilComponent,
  ProjectFinanceComponent,
  SolarEnquiryComponent,
  NexusAddonTablesComponent,
  FurnitureEnquiryComponent,
  InteriorEnquiryComponent,
  PackersAndMoversEnquiryComponent,
  CctvComponent,
  LandSurveyComponent,
  LandFencingComponent,
  CreditCardComponent,
  HomeAutomationComponent,
  PropertyInsuranceComponent,
  PrefabHomesAndPropertiesComponent,
  DronesComponent,
  //mobile components
  MbCibilComponent,
  MbLoansComponent,
  MbCctvEnquiryComponent,
  MbLandSurveyComponent,
  MbLandFencingComponent,
  MbSolarComponent,

]
