import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailtProductItemsComponent } from './detailt-product-items.component';

describe('DetailtProductItemsComponent', () => {
  let component: DetailtProductItemsComponent;
  let fixture: ComponentFixture<DetailtProductItemsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailtProductItemsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailtProductItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
