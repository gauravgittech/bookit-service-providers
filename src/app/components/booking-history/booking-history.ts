import { Component, inject, OnInit } from '@angular/core';
import { Booking } from '../../models/bookings.type';
import { Bookings } from '../../services/bookings';
import { DatePipe } from '@angular/common';
import { FirstCapitalPipe } from '../../pipes/first-capital-pipe';
import { Highlight } from '../../directives/highlight';

@Component({
  selector: 'app-booking-history',
  imports: [DatePipe, FirstCapitalPipe, Highlight],
  templateUrl: './booking-history.html',
  styleUrl: './booking-history.scss',
})
export class BookingHistory implements OnInit{
  bookingsList: Array<Booking> = []
  bookingService = inject(Bookings)
  ngOnInit(): void {
    this.bookingsList = this.bookingService.getPastBookings()
  }
}
