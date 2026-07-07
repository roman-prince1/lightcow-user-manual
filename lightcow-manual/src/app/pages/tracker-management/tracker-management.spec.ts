import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackerManagement } from './tracker-management';

describe('TrackerManagement', () => {
  let component: TrackerManagement;
  let fixture: ComponentFixture<TrackerManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackerManagement],
    }).compileComponents();

    fixture = TestBed.createComponent(TrackerManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
