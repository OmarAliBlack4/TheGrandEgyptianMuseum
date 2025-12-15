import { Component } from '@angular/core';

@Component({
  selector: 'app-exhibits',
  templateUrl: './exhibits.component.html',
  styleUrls: ['./exhibits.component.css']
})
export class ExhibitsComponent {

  exhibits = [
    {
      id: 1,
      name: 'Tutankhamun Golden Mask',
      era: 'New Kingdom',
      description: 'The iconic golden mask of Pharaoh Tutankhamun.',
      image: 'assets/images/tutankhamun.jpg'
    },
    {
      id: 2,
      name: 'Statue of Ramses II',
      era: 'New Kingdom',
      description: 'A massive statue of Pharaoh Ramses II.',
      image: 'assets/images/ramses-ii.jpg'
    },
    {
      id: 3,
      name: 'Rosetta Stone',
      era: 'Ptolemaic Period',
      description: 'The key to deciphering hieroglyphs.',
      image: 'assets/images/rosetta-stone.jpg'
    }
  ];

  searchText = '';

  get filteredExhibits() {
    return this.exhibits.filter(e =>
      e.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}
