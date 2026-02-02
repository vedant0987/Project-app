import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-booknow',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './booknow.component.html',
  styleUrls: ['./booknow.component.css']
})
export class BooknowComponent {

  bookingData = {
    name: '',
    email: '',
    origin: '',
    destination: '',
    travelDate: ''
  };

  constructor(private http: HttpClient) {}

  submitBooking() {
    // Validate form
    if (!this.bookingData.name || !this.bookingData.email || !this.bookingData.origin ||
        !this.bookingData.destination || !this.bookingData.travelDate) {
      alert('Please fill all fields! ⚠️');
      return;
    }

    this.http.post('http://localhost:8080/api/bookings', this.bookingData)
      .subscribe({
        next: (res) => {
          alert('Booking successful! ✅');
          console.log('Booking response:', res);
          // Reset form
          this.bookingData = { name: '', email: '', origin: '', destination: '', travelDate: '' };
        },
        error: (err) => {
          alert('Booking failed! ❌');
          console.error('Booking error:', err);
        }
      });
  }
}
