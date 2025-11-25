import { Component, signal } from '@angular/core';
import { BookingList } from "../../components/booking-list/booking-list";
import { Earnings } from "../../components/earnings/earnings";
import { Calendar } from "../../components/calendar/calendar";

@Component({
  selector: 'app-homepage',
  imports: [BookingList, Earnings, Calendar],
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss',
})
export class Homepage {
  amount = signal("3352");
}
