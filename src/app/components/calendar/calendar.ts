import { Component, inject, OnInit, signal } from '@angular/core';
import { Todo } from '../../services/todo';
import { TodoType } from '../../models/todo.type';
import { map, tap, switchMap, distinctUntilChanged, debounceTime } from 'rxjs'
@Component({
  selector: 'app-calendar',
  imports: [],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
})
export class Calendar implements OnInit{
  todoService = inject(Todo);
  todoItems = signal<Array<TodoType>>([]);
  ngOnInit(): void {
    this.todoService.getTodoList().pipe(map((x)=> x),tap((y)=>console.log(y, "Tapping"))).subscribe((res)=>{
      this.todoItems.set(res);
    })
    this.todoService.searchString$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((str)=>{
        return this.todoService.getTodoList(str)
    })).subscribe((res)=>{
        this.todoItems.set(res)
    })
  }
}
