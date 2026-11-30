import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-greeting',
  imports: [],
  templateUrl: './greeting.html',
  styleUrl: './greeting.scss',
})
export class Greeting {
  @Input() name = '';
  @Output() nameChange = new EventEmitter<void>();

  greet() {
    this.nameChange.emit();
  }
}
