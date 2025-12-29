import { Component } from '@angular/core';
import { DiceGameComponent } from './dice-game/dice-game.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DiceGameComponent],
  template: `<app-dice-game />`
})
export class AppComponent {}
