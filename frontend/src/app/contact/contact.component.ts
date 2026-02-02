import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contact = {
    name: '',
    email: '',
    message: ''
  };

  constructor(private http: HttpClient) {}

  onSubmit() {
  if (!this.contact.name || !this.contact.email || !this.contact.message) {
    alert('Please fill all fields! ⚠️');
    return;
  }

  this.http.post('http://localhost:8080/api/contact', this.contact)
    .subscribe({
      next: (res) => {
        alert(`Thank you, ${this.contact.name}! Your message has been received.`);
        console.log('Contact response:', res);
        this.contact = { name: '', email: '', message: '' }; // reset form
      },
      error: (err) => {
        alert('Submission failed! ❌');
        console.error('Error:', err);
      }
    });
}

}