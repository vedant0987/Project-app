import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http'; // ✅ import HttpClientModule

import { AppComponent } from './app/app.component';
import { HomeComponent } from './app/home/home.component';
import { AboutComponent } from './app/about/about.component';
import { LoginComponent } from './app/login/login.component';
import { ContactComponent } from './app/contact/contact.component';
import { FlightsComponent } from './app/flights/flights.component';
import { BooknowComponent } from './app/booknow/booknow.component';

const routes = [
  { path: '', component: HomeComponent },        // default route
  { path: 'login', component: LoginComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'flights', component: FlightsComponent },
  { path: 'booknow', component: BooknowComponent },
  { path: '**', redirectTo: '' }                 // wildcard redirect
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    importProvidersFrom(HttpClientModule)       // ✅ add HttpClientModule here
  ]
});
