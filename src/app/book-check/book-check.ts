import { Component } from '@angular/core';
import { LibraryService } from '../services/library';

@Component({
  selector: 'app-book-check',
  standalone: true,
  templateUrl: './book-check.html'
})
export class BookCheckComponent {

  result = '';

  constructor(private libraryService: LibraryService) {}

 checkBook(bookId: string) {
  this.libraryService.getBookAvailability(bookId)
    .subscribe(res => this.result = res);
}
}


