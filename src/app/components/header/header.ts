import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";
import { of, mergeMap, debounceTime, distinctUntilChanged } from 'rxjs';
import { Todo } from '../../services/todo';

@Component({
  selector: 'app-header',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {
  title = signal("Service Provider App")
  todoService = inject(Todo)
  search = new FormControl('')
  ngOnInit(){
    this.search.valueChanges.pipe().subscribe((val)=>{
      console.log("hola",val)
      this.todoService.updateSearch(val)
    })
  }
}