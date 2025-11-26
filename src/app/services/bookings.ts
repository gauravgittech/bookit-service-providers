import { Injectable } from '@angular/core';
import { Booking } from '../models/bookings.type';

@Injectable({
  providedIn: 'root',
})
export class Bookings {
  bookings: Array<Booking> = [
    {
      id: 1,
      name: 'john',
      time: new Date(),
      status: 'pending'
    },
    {
      id: 2,
      name: 'paul',
      time: new Date(),
      status: 'pending'
    },
    {
      id: 3,
      name: 'gaultier',
      time: new Date(),
      status: 'pending'
    },
    {
      id: 4,
      name: 'alice',
      time: new Date('2020-01-01T09:00:00'),
      status: 'completed'
    },
    {
      id: 5,
      name: 'bob',
      time: new Date('2021-06-15T14:30:00'),
      status: 'completed'
    },
    {
      id: 6,
      name: 'carol',
      time: new Date('2022-11-20T11:15:00'),
      status: 'completed'
    }
  ]

  getBookings(){
    return this.bookings;
  }

  getPastBookings(){
    return this.bookings.filter(b => b.status === 'completed');
  }
}
