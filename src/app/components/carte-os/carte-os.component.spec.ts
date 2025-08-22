import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarteOsComponent } from './carte-os.component';

describe('CarteOsComponent', () => {
  let component: CarteOsComponent;
  let fixture: ComponentFixture<CarteOsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarteOsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarteOsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
