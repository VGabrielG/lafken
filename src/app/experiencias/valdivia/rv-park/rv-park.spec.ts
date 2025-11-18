import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RvPark } from './rv-park';

describe('RvPark', () => {
  let component: RvPark;
  let fixture: ComponentFixture<RvPark>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RvPark]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RvPark);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
