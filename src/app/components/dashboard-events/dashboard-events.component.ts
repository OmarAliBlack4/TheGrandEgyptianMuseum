import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-events',
  templateUrl: './dashboard-events.component.html'
})
export class DashboardEventsComponent {

  events = [
    { id: 1, title: 'Tut Exhibition' },
    { id: 2, title: 'Night Tour' }
  ];

  add(title: string) {
    this.events.push({
      id: Date.now(),
      title
    });
  }

  delete(id: number) {
    this.events = this.events.filter(e => e.id !== id);
  }
}
