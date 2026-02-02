import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; // ✅ Import CommonModule

@Component({
  selector: 'app-flights',
  standalone: true,                  // make it standalone
  imports: [CommonModule],           // ✅ Add CommonModule here
  templateUrl: './flights.component.html',
  styleUrls: ['./flights.component.css']
})
export class FlightsComponent {

  flights = [
    { name: 'New York to London', price: '$499', img: 'assets/flight1.jpeg' },
    { name: 'Paris to Tokyo', price: '$899', img: 'assets/flight2.jpg' },
    { name: 'Sydney to Los Angeles', price: '$899', img: 'assets/flight3.jpg' }
  ];

  constructor(private router: Router) { }

  goToBooknow() {
    this.router.navigate(['/booknow']);  // Angular navigation
  }

}
