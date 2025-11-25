import { Component, inject, OnInit } from '@angular/core';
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
  bookingsList: Array<Booking> = []
  bookingService = inject(Bookings)
  ngOnInit(): void {
    this.bookingsList = this.bookingService.getBookings()
  }
}
