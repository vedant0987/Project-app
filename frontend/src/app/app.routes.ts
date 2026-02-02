import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';  // add this
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './login/login.component';
import { FlightsComponent } from './flights/flights.component';
import { BooknowComponent } from './booknow/booknow.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },       // ✅ added
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { path: 'flights', component: FlightsComponent },
  { path: 'booknow', component: BooknowComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' } // optional wildcard
];
