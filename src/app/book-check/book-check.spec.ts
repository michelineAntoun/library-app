import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookCheck } from './book-check';

describe('BookCheck', () => {
  let component: BookCheck;
  let fixture: ComponentFixture<BookCheck>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookCheck]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookCheck);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
