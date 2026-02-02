import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  showLogin = true; // Toggle between login & signup

  constructor(private http: HttpClient) {}

  toggleForm() {
    this.showLogin = !this.showLogin;
  }

  loginSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Login data:', form.value);

this.http.post('http://localhost:8080/api/auth/login', form.value, { responseType: 'text' })        .pipe(
          catchError(err => {
            alert('Login failed: ' + err.error || err.message);
            return throwError(() => err);
          })
        )
        .subscribe(res => {
          alert(res); // you can replace with page redirect
          form.resetForm();
        });
    }
  }

  
signupSubmit(form: NgForm) {
  if (form.valid) {
    console.log('Signup data:', form.value);

    this.http.post('http://localhost:8080/api/auth/signup', form.value, { responseType: 'text' })
      .pipe(
        catchError(err => {
          alert('Signup failed: ' + (err.error?.message || err.message));
          return throwError(() => err);
        })
      )
      .subscribe(res => {
        alert(res); // show backend response
        form.resetForm();
        this.showLogin = true; // show login form after signup
      });
  }
}
}
