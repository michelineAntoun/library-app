import { Component, signal } from '@angular/core';
import { BookCheckComponent } from './book-check/book-check';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BookCheckComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('library-app');
}
