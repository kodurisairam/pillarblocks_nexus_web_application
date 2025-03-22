import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AssociateMyProfileComponent } from '../../associates/associate-my-profile/associate-my-profile.component';
import { FavoriteListingsComponent } from '../../favorite-listings/favorite-listings.component';
import { FavoriteProjectsComponent } from '../../favorite-projects/favorite-projects.component';
import { FavoritePgHostelsComponent } from '../../favorite-pg-hostels/favorite-pg-hostels.component';
import { PaymentLogComponent } from '../../payment-log/payment-log.component';
import { ChangePasswordComponent } from '../../change-password/change-password.component';
import { LeadsForPropertiesComponent } from '../../leads-for-properties/leads-for-properties.component';
import { MbPaymentLoginComponent } from '../../mobile-layout-components/mb-payment-login/mb-payment-login.component';
import { MbProfileEditComponent } from '../../mobile-layout-components/mb-profile-edit/mb-profile-edit.component';
import { MyCommissionsComponent } from '../../my-commissions/my-commissions.component';
const routes: Routes = [
  {
    path:'associateMyProfile',
    component:AssociateMyProfileComponent
  },
  {
    path:'favorite-listings',
    component:FavoriteListingsComponent
  },
  {
    path:'favorite-projects',
    component:FavoriteProjectsComponent
  },
  {
    path:'favorite-hostels',
    component:FavoritePgHostelsComponent
  },
  {
    path:'payment-log',
    component:PaymentLogComponent
  },
  {
    path:'Commission-Properties',
    component:MyCommissionsComponent
  },
  {
    path:'change-password',
    component:ChangePasswordComponent
  },
  {
    path:'leads-properties',
    component:LeadsForPropertiesComponent
  },
  {
    path:'profile-edit',
    component:MbProfileEditComponent,
  },
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountModuleRoutingModule { }
export const accountRouter=[
  AssociateMyProfileComponent,
  FavoriteListingsComponent,
  FavoriteProjectsComponent,
  FavoritePgHostelsComponent,
  PaymentLogComponent,
  ChangePasswordComponent,
  LeadsForPropertiesComponent,
  MbPaymentLoginComponent,
  MbProfileEditComponent,
  MyCommissionsComponent



]
