import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'rollHistory',
  standalone: true
})
export class RollHistoryPipe implements PipeTransform {

    transform(history: Array<[number, number]>): string {
        if (!history || history.length === 0) {
          return '';
        }
      
        return history
          .map(([d1, d2]) => `[${d1}, ${d2}]`)
          .join(' ');
      }      
}