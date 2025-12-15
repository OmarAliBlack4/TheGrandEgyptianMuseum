import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-tickets',
  templateUrl: './tickets.component.html',
  styleUrl: './tickets.component.css'
})
export class TicketsComponent {


  ticketForm!: FormGroup;
  totalPrice = 0;

  prices: any = {
    adult: 200,
    student: 100,
    child: 50
  };

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.ticketForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      date: ['', Validators.required],
      type: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]]
    });

    // Recalculate price on form changes
    this.ticketForm.valueChanges.subscribe(() => {
      this.calculatePrice();
    });
  }

  calculatePrice() {
    const type = this.ticketForm.get('type')?.value;
    const quantity = this.ticketForm.get('quantity')?.value || 0;
    const pricePerTicket = this.prices[type] || 0;

    this.totalPrice = pricePerTicket * quantity;
  }

  bookTicket() {
    if (this.ticketForm.invalid) return;

    console.log('Ticket Booking:', this.ticketForm.value);
    alert(`Booking confirmed! Total: ${this.totalPrice} EGP`);

    this.ticketForm.reset({ quantity: 1 });
    this.totalPrice = 0;
  }
}
