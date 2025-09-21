import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePageComponent } from './components/home-page/home-page.component';
import { SignupComponent } from './components/auth/signup/signup.component';
import { LoginComponent } from './components/auth/login/login.component';
import { ForgetpasswordComponent } from './components/auth/forgetpassword/forgetpassword.component';
import { OtpPageComponent } from './components/auth/otp-page/otp-page.component';
import { MainpageComponent } from './components/mainpage/mainpage.component';
import { InsurancepageComponent } from './components/insurancepage/insurancepage.component';
import { CarinsuranceComponent } from './components/carinsurance/carinsurance.component';
import { InsuranceOffersComponent } from './components/insurance-offers/insurance-offers.component';
import { PersonalInformatinComponent } from './components/personal-informatin/personal-informatin.component';
import { DownloadAppComponent } from './components/download-app/download-app.component';
import { DocumentwalletComponent } from './components/documentwallet/documentwallet.component';
import { AddcompensationComponent } from './components/addcompensation/addcompensation.component';
import { CompensationsListComponent } from './components/compensations-list/compensations-list.component';
import { EmptyCompensationsComponent } from './components/empty-compensations/empty-compensations.component';
import { OrderTrackingComponent } from './components/order-tracking/order-tracking.component';
import { ComplaintsComponent } from './components/complaints/complaints.component';
import { AddcomplaintsComponent } from './components/addcomplaints/addcomplaints.component';
import { SettingComponent } from './components/setting/setting.component';
import { EmptyComplaintsComponent } from './components/empty-complaints/empty-complaints.component';
import { OrdertrackingComplaintsComponent } from './components/ordertracking-complaints/ordertracking-complaints.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'homepage', pathMatch: 'full' },
  { path: 'homepage', component: HomePageComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'login', component: LoginComponent },
  { path: 'forgetpassword', component: ForgetpasswordComponent },
  { path: 'otppage', component: OtpPageComponent },
  { path: 'mainpage', component: MainpageComponent, canActivate: [AuthGuard] },
  { path: 'insurancepage', component: InsurancepageComponent, canActivate: [AuthGuard] },
  { path: 'carinsurance', component: CarinsuranceComponent, canActivate: [AuthGuard] },
  { path: 'insuranceoffer', component: InsuranceOffersComponent, canActivate: [AuthGuard] },
  { path: 'personalinformatin', component: PersonalInformatinComponent, canActivate: [AuthGuard] },
  { path: 'downloadapp', component: DownloadAppComponent, canActivate: [AuthGuard] },
  { path: 'documentwallet', component: DocumentwalletComponent, canActivate: [AuthGuard] },
  { path: 'addcompensation', component: AddcompensationComponent, canActivate: [AuthGuard] },
  { path: 'compensations', component: CompensationsListComponent, canActivate: [AuthGuard] },
  { path: 'nocompensations', component: EmptyCompensationsComponent, canActivate: [AuthGuard] },
  { path: 'ordertracking/:id', component: OrderTrackingComponent, canActivate: [AuthGuard] },
  { path: 'complaints', component: ComplaintsComponent, canActivate: [AuthGuard] },
  { path: 'addcomplaints', component: AddcomplaintsComponent, canActivate: [AuthGuard] },
  { path: 'setting', component: SettingComponent, canActivate: [AuthGuard] },
  { path: 'nocomplaints', component: EmptyComplaintsComponent, canActivate: [AuthGuard] },
  { path: 'ordertracking-complaints/:id', component: OrdertrackingComplaintsComponent, canActivate: [AuthGuard] },
];
@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
