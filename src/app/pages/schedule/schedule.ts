import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { BookingList } from "../../components/booking-list/booking-list";
import { Todo } from "../../services/todo"
@Component ({
  selector: "sechdule",
  templateUrl: "./schedule.html",
  styleUrl: "./schedule.scss",
  imports: [BookingList],
})
export class Schedule implements OnInit{
  bookingService = inject(Todo)
  searchString = signal<string | unknown>('')
  filtering = computed(()=>`The results is for id: ${this.searchString}`)
  constructor(){
  }
  ngOnInit(){
    this.bookingService.searchString$.subscribe((res)=>{
      this.searchString.set(res)
    })
  }
}