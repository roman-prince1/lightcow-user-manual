import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhysiologicalMonitoring } from './physiological-monitoring';

describe('PhysiologicalMonitoring', () => {
  let component: PhysiologicalMonitoring;
  let fixture: ComponentFixture<PhysiologicalMonitoring>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhysiologicalMonitoring],
    }).compileComponents();

    fixture = TestBed.createComponent(PhysiologicalMonitoring);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
