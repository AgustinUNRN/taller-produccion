import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogDetailMovieComponent } from './dialog-detail-movie.component';

describe('DialogDetailMovieComponent', () => {
  let component: DialogDetailMovieComponent;
  let fixture: ComponentFixture<DialogDetailMovieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogDetailMovieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DialogDetailMovieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
