import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-event-details',
  templateUrl: './event-details.component.html',
  styleUrls: ['./event-details.component.css']
})
export class EventDetailsComponent implements OnInit {

  eventId!: number;
  event: any;

  events = [
    {
      id: 1,
      title: 'Tutankhamun Exhibition',
      date: '2025-03-15',
      location: 'Grand Egyptian Museum',
      image: 'assets/images/event1.jpg',
      description: 'Exclusive exhibition of Tutankhamun treasures.',
      details: 'This exhibition features original artifacts discovered in the Valley of the Kings.'
    },
    {
      id: 2,
      title: 'Ancient Egypt Night Tour',
      date: '2025-04-10',
      location: 'Egyptian Museum Cairo',
      image: 'assets/images/event2.jpg',
      description: 'A special night tour with guided storytelling.',
      details: 'Enjoy a magical night tour with professional Egyptologists.'
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.eventId = Number(this.route.snapshot.paramMap.get('id'));
    this.event = this.events.find(e => e.id === this.eventId);
  }
}
