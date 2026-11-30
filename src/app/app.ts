import { Component } from '@angular/core';
import { Greeting } from './greeting/greeting';

@Component({
  selector: 'app-root',
  imports: [Greeting],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  name = 'Angular!!!';

  handleNameChange() {
    console.log('Name change event received!');
    console.log('Parent received event from child component.');
  }
}
