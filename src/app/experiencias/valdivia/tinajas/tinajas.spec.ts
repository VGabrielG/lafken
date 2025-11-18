import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tinajas } from './tinajas';

describe('Tinajas', () => {
  let component: Tinajas;
  let fixture: ComponentFixture<Tinajas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tinajas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tinajas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
