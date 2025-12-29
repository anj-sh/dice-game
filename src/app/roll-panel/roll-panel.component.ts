import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-roll-panel',
  standalone: true,
  template: `
    <div style="border: 2px solid black; padding: 10px; width: 200px">
      <p>{{ isWin ? 'Win' : 'Loss' }}</p>
      <button (click)="onRoll()">Roll</button>
    </div>
  `
})
export class RollPanelComponent {
  @Input() isWin = false;
  @Output() roll = new EventEmitter<void>();

  onRoll() {
    this.roll.emit();
  }
}