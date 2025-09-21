// src/app/app.module.ts

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { LottieModule } from 'ngx-lottie';
import { NgxPaginationModule } from 'ngx-pagination';
import player from 'lottie-web';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon'
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
import { Ng2TelInputModule } from 'ng2-tel-input';
import { NgxMatDatetimePickerModule, NgxMatNativeDateModule, NgxMatTimepickerModule } from '@angular-material-components/datetime-picker';
import { MatFileUploadModule } from 'angular-material-fileupload';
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
import { NavbarComponent } from './components/shared/navbar/navbar.component';
import { SidebarComponent } from './components/shared/sidebar/sidebar.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { EmptyComplaintsComponent } from './components/empty-complaints/empty-complaints.component';
import { OrdertrackingComplaintsComponent } from './components/ordertracking-complaints/ordertracking-complaints.component';

import { AuthInterceptor } from './interceptor/auth.interceptor';
import { AuthService } from './services/auth.service';
import { SpinnerComponent } from './components/shared/spinner/spinner.component';

export function playerFactory() {
  return player;
}

@NgModule({
  declarations: [
    AppComponent,
    HomePageComponent,
    SignupComponent,
    LoginComponent,
    ForgetpasswordComponent,
    OtpPageComponent,
    MainpageComponent,
    InsurancepageComponent,
    CarinsuranceComponent,
    InsuranceOffersComponent,
    PersonalInformatinComponent,
    DownloadAppComponent,
    DocumentwalletComponent,
    AddcompensationComponent,
    CompensationsListComponent,
    EmptyCompensationsComponent,
    OrderTrackingComponent,
    ComplaintsComponent,
    AddcomplaintsComponent,
    SettingComponent,
    NavbarComponent,
    SidebarComponent,
    EmptyComplaintsComponent,
    OrdertrackingComplaintsComponent,
    SpinnerComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule,
    MatTableModule,
    MatPaginatorModule,
    LottieModule.forRoot({ player: playerFactory }),
    FontAwesomeModule,
    NgxPaginationModule,
    MatFileUploadModule,
    FormsModule,
    MatSelectModule,
    CommonModule,
    Ng2TelInputModule,
    MatSidenavModule,
    ToastrModule.forRoot({
      progressBar: true,
      progressAnimation: 'decreasing',
      timeOut: 4000
    }),
    NgxMatDatetimePickerModule,
    NgxMatTimepickerModule,
    MatIconModule,
    NgxMatNativeDateModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient]
      }
    }),
  ],
  providers: [
    AuthService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http);
}
