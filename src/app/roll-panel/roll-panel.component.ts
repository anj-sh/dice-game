import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-roll-panel',
  standalone: true,
  template: `
    <div class="roll-panel">
      <p>{{ isWin ? 'Win 🎉' : 'Loss' }}</p>
      <button (click)="onRoll()">Roll</button>
    </div>
  `,
  styleUrls: ['./roll-panel.component.css']
})
export class RollPanelComponent {
  @Input() isWin = false;
  @Output() roll = new EventEmitter<void>();

  onRoll() {
    this.roll.emit();
  }
}