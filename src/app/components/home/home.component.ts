import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  exhibits = [
  {
    id: 1,
    name: 'Tutankhamun Golden Mask',
    description: 'The famous mask of the boy king Tutankhamun.',
    image: 'assets/images/Tutankhamun-the-Immersive-Exhibition-Poster-1152x1652.webp',
    isSpecial: true
  },
  {
    id: 2,
    name: 'Rosetta Stone',
    description: 'The key to deciphering Egyptian hieroglyphs.',
    image: 'assets/images/tutankhamun-immersive-experience-in-gem-in-egypt.webp',
    isSpecial: false
  },
  {
    id: 3,
    name: 'Statue of Ramses II',
    description: 'A majestic statue of Pharaoh Ramses II.',
    image: 'assets/images/tutankhamun-collection-grand-egyptian-museum-1747168934q9M3B.webp',
    isSpecial: false
  },
    {
    id: 1,
    name: 'Tutankhamun Golden Mask',
    description: 'The famous mask of the boy king Tutankhamun.',
    image: 'assets/images/Tutankhamun-the-Immersive-Exhibition-Poster-1152x1652.webp',
    isSpecial: false
  },
  {
    id: 2,
    name: 'Rosetta Stone',
    description: 'The key to deciphering Egyptian hieroglyphs.',
    image: '../../../assets/images/tutankhamun-immersive-experience-in-gem-in-egypt.webp',
    isSpecial: false
  },
  {
    id: 3,
    name: 'Statue of Ramses II',
    description: 'A majestic statue of Pharaoh Ramses II.',
    image: 'assets/images/tutankhamun-collection-grand-egyptian-museum-1747168934q9M3B.webp',
    isSpecial: false
  }
];


  events = [
    { id: 1, title: 'Ancient Jewelry Exhibition', date: new Date('2025-12-25'), image: '../../../assets/images/2023112121afe8ebf2df4e428a214e6f22668515_20231121896df96ddc934e9f9c02cc3c3859b05a.jpg' },
    { id: 2, title: 'Pharaohs & Statues', date: new Date('2026-01-10'), image: '../../../assets/images/a-wonderful-picture-of-the-historical-statue-of-king-tutankhamun-in-egypt-1024x461.webp' },
    { id: 3, title: 'Mummies Special Display', date: new Date('2026-02-05'), image: '../../../assets/images/960x0.webp' }
  ];
}
