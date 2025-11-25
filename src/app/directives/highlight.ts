import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class Highlight {
  element = inject(ElementRef)
  @HostListener('click') onClick(){
    this.element.nativeElement.style.background = "rgb(25 136 117 / 94%)"
    this.element.nativeElement.style.color = "white"
  }

  constructor() { 
  }
}
