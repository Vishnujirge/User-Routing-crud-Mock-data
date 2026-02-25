import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './shared/material/material.module';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { UserDashboardComponent } from './shared/components/Users/user-dashboard/user-dashboard.component';
import { UserFormComponent } from './shared/components/Users/user-form/user-form.component';
import { UserDetailsComponent } from './shared/components/Users/user-details/user-details.component';
import { UserCardComponent } from './shared/components/Users/user-card/user-card.component';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';

import {HttpClientModule} from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [AppComponent, NavbarComponent, UserDashboardComponent, UserFormComponent, UserDetailsComponent, UserCardComponent, GetConfirmComponent],
  imports: [BrowserModule, AppRoutingModule, BrowserAnimationsModule
    ,MaterialModule,HttpClientModule,ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
