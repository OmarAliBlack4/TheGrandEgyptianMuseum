import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-exhibit-details',
  templateUrl: './exhibit-details.component.html',
  styleUrls: ['./exhibit-details.component.css']
})
export class ExhibitDetailsComponent implements OnInit {

  exhibitId!: number;

  exhibits = [
    {
      id: 1,
      name: 'Tutankhamun Golden Mask',
      era: 'New Kingdom',
      description: 'The iconic golden mask of Pharaoh Tutankhamun.',
      image: 'assets/images/tutankhamun.jpg',
      details: 'Made of solid gold and precious stones, discovered in 1922.'
    },
    {
      id: 2,
      name: 'Statue of Ramses II',
      era: 'New Kingdom',
      description: 'A massive statue of Pharaoh Ramses II.',
      image: 'assets/images/ramses-ii.jpg',
      details: 'Ramses II ruled for 66 years and built many monuments.'
    }
  ];

  exhibit: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.exhibitId = Number(this.route.snapshot.paramMap.get('id'));
    this.exhibit = this.exhibits.find(e => e.id === this.exhibitId);
  }
}
