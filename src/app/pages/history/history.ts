import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { BookingHistory } from '../../components/booking-history/booking-history';
import { Todo } from '../../services/todo'
@Component ({
  selector: "history",
  templateUrl: "./history.html",
  styleUrl: "./history.scss",
  imports: [BookingHistory],
})
export class History implements OnInit{
  bookingService = inject(Todo)
  searchString = signal<string | unknown>('')
  filtering = computed(()=>`The results is for id: ${this.searchString}`)
  constructor(){
  }
  ngOnInit(){
    this.bookingService.searchString$.subscribe((res:any)=>{
      this.searchString.set(res)
    })
  }
}
