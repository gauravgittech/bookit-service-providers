import { CurrencyPipe } from '@angular/common';
import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-earnings',
  imports: [CurrencyPipe],
  templateUrl: './earnings.html',
  styleUrl: './earnings.scss',
})
export class Earnings {
  amount = input<string>()
  hide = signal(false)
  hideAmount = ()=> {
    this.hide.update((hide) => !hide)
  }
}
