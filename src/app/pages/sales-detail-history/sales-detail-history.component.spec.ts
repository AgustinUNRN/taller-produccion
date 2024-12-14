import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesDetailHistoryComponent } from './sales-detail-history.component';

describe('SalesDetailHistoryComponent', () => {
  let component: SalesDetailHistoryComponent;
  let fixture: ComponentFixture<SalesDetailHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalesDetailHistoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesDetailHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
