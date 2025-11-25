import { Injectable } from '@angular/core';
import { Booking } from '../models/bookings.type';

@Injectable({
  providedIn: 'root',
})
export class Bookings {
  bookings: Array<Booking> = [{
    id: 1,
    name: "john",
    time: new Date()
  },
  {
    id: 2,
    name: "paul",
    time: new Date()
  },
  {
    id: 3,
    name: "gaultier",
    time: new Date()
  }]
  getBookings(){
    return this.bookings;
  }
}
