import { Component } from '@angular/core';

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent {

  events = [
    {
      id: 1,
      title: 'Tutankhamun Exhibition',
      date: '2025-03-15',
      location: 'Grand Egyptian Museum',
      image: 'assets/images/event1.jpg',
      description: 'Exclusive exhibition of Tutankhamun treasures.'
    },
    {
      id: 2,
      title: 'Ancient Egypt Night Tour',
      date: '2025-04-10',
      location: 'Egyptian Museum Cairo',
      image: 'assets/images/event2.jpg',
      description: 'A special night tour with guided storytelling.'
    }
  ];
}
