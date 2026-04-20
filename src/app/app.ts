import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-angular-app');

  count = signal(0);

  buttons = [
    { label: '-', action: 'dec', color: 'bg-red-600' },
    { label: '0', action: 'reset', color: 'bg-neutral-700' },
    { label: '+', action: 'inc', color: 'bg-blue-600' }
  ];

  handle(action: string) {
    if (action === 'inc') this.count.update(c => c + 1);
    if (action === 'dec') this.count.update(c => c - 1);
    if (action === 'reset') this.count.set(0);
  }
}
