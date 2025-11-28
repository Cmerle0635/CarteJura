import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoOsComponent } from './info-os.component';

describe('InfoOsComponent', () => {
  let component: InfoOsComponent;
  let fixture: ComponentFixture<InfoOsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfoOsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoOsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
