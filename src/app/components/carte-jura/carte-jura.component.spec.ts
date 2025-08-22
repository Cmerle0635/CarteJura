import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarteJuraComponent } from './carte-jura.component';

describe('CarteJuraComponent', () => {
  let component: CarteJuraComponent;
  let fixture: ComponentFixture<CarteJuraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarteJuraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarteJuraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
