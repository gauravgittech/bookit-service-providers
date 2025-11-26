import { Component, inject, OnInit, Input } from '@angular/core';
import { Booking } from '../../models/bookings.type';
import { Bookings } from '../../services/bookings';
import { DatePipe } from '@angular/common';
import { FirstCapitalPipe } from '../../pipes/first-capital-pipe';
import { Highlight } from '../../directives/highlight';

@Component({
  selector: 'app-booking-list',
  imports: [DatePipe, FirstCapitalPipe, Highlight],
  templateUrl: './booking-list.html',
  styleUrl: './booking-list.scss',
})
export class BookingList implements OnInit{
  @Input() status?: string
  bookingsList: Array<Booking> = []
  bookingService = inject(Bookings)
  ngOnInit(): void {
    const all = this.bookingService.getBookings()
    this.bookingsList = this.status ? all.filter(b => b.status === this.status) : all
  }
}
