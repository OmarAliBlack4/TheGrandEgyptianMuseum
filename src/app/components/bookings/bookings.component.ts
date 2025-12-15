import { Component } from '@angular/core';

@Component({
  selector: 'app-bookings',
  templateUrl: './bookings.component.html',
  styleUrl: './bookings.component.css'
})
export class BookingsComponent {
 bookings = [
    { id: 1, name: 'Omar Ali', ticketType: 'Adult', date: '2025-12-20' },
    { id: 2, name: 'Sana', ticketType: 'Child', date: '2025-12-21' }
  ];

  delete(id: number) {
    this.bookings = this.bookings.filter(b => b.id !== id);
  }


}
