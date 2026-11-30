import { Component } from '@angular/core';
import { Card } from './card/card';
import { Greeting } from './greeting/greeting';
import { UserCard } from './user-card/user-card';

@Component({
  selector: 'app-root',
  imports: [Greeting, Card, UserCard],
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
