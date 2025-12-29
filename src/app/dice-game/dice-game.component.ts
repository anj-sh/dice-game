import { Component, OnInit } from '@angular/core';
import { RollPanelComponent } from '../roll-panel/roll-panel.component';
import { RollHistoryPipe } from '../roll-history.pipe';

@Component({
  selector: 'app-dice-game',
  standalone: true,
  imports: [RollPanelComponent, RollHistoryPipe],
  template: `
  <h2>Dice Game</h2>

  <p>Dice 1: {{ dice1 }}</p>
  <p>Dice 2: {{ dice2 }}</p>
  <p>Sum: {{ dice1 + dice2 }}</p>

  <app-roll-panel
    [isWin]="isWin"
    (roll)="rollDice()"
  ></app-roll-panel>

  <p>History: {{ history | rollHistory }}</p>
`

})
export class DiceGameComponent implements OnInit {

    dice1 = 1;
    dice2 = 1;
    history: Array<[number, number]> = [];

    rollDice() {
        this.dice1 = Math.floor(Math.random() * 6) + 1;
        this.dice2 = Math.floor(Math.random() * 6) + 1;
      
        this.history = [...this.history, [this.dice1, this.dice2]];
      }      

      get isWin(): boolean {
        return this.dice1 + this.dice2 === 7;
      }
      
      ngOnInit() {
        this.rollDice();
      }
      
}
