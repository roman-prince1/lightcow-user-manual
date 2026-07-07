import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HerdProphylaxis } from './herd-prophylaxis';

describe('HerdProphylaxis', () => {
  let component: HerdProphylaxis;
  let fixture: ComponentFixture<HerdProphylaxis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HerdProphylaxis],
    }).compileComponents();

    fixture = TestBed.createComponent(HerdProphylaxis);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
