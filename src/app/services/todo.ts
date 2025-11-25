import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TodoType } from '../models/todo.type'
import { BehaviorSubject, Subject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class Todo {
  http = inject(HttpClient)
  searchString$ = new Subject()
  getTodoList(id?: unknown){
    let url = `https://jsonplaceholder.typicode.com/todos`
    url = id ? url + '?id=' + id : url;
    return this.http.get<Array<TodoType>>(url)
  }
  updateSearch(key: string | null){
    this.searchString$.next(key);
  }
}
