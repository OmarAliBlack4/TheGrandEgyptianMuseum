import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-exhibits',
  templateUrl: './dashboard-exhibits.component.html'
})
export class DashboardExhibitsComponent {

  exhibits = [
    { id: 1, name: 'Tutankhamun Mask' },
    { id: 2, name: 'Ramses II Statue' }
  ];

  add(name: string) {
    this.exhibits.push({
      id: Date.now(),
      name
    });
  }

  delete(id: number) {
    this.exhibits = this.exhibits.filter(e => e.id !== id);
  }
}
