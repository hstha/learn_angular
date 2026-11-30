import { Component } from '@angular/core';
import { Card } from '../card/card';

@Component({
  selector: 'app-user-card',
  imports: [Card],
  templateUrl: './user-card.html',
  styleUrl: './user-card.scss',
})
export class UserCard {
  name = 'Sarah';
  role = 'Frontend Developer';
  bio = 'Passionate about creating beautiful and functional user interfaces.';
}
