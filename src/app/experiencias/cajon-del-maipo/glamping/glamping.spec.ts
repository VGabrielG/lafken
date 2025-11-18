import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Glamping } from './glamping';

describe('Glamping', () => {
  let component: Glamping;
  let fixture: ComponentFixture<Glamping>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Glamping]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Glamping);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
