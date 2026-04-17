import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of, switchMap } from 'rxjs';

export interface Loan {
  bookId: string;
  patronId: string;
  dueDate: string;
}

@Injectable({
  providedIn: 'root'
})
export class LibraryService {

  constructor(private http: HttpClient) {}

  private getLoans(): Observable<Loan[]> {
    return this.http.get<Loan[]>('/assets/loans.json');
  }

  getBookAvailability(bookId: string): Observable<string> {
  const books$ = this.http.get<any[]>('/assets/books.json');
  const loans$ = this.http.get<any[]>('/assets/loans.json');

  return books$.pipe(
    map(books => books.find(b => b.id === bookId)),
    switchMap(book => {
      if (!book) {
        return of('Book not found in library system');
      }

      return loans$.pipe(
        map(loans => {
          const loan = loans.find(l => l.bookId === bookId);

          if (loan) {
            return `Book is currently on loan. Return due date: ${loan.dueDate}`;
          }

          return 'Book is available for loan.';
        })
      );
    })
  );
}
}