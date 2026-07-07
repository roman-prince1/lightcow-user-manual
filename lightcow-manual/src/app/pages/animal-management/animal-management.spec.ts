import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnimalManagement } from './animal-management';

describe('AnimalManagement', () => {
  let component: AnimalManagement;
  let fixture: ComponentFixture<AnimalManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnimalManagement],
    }).compileComponents();

    fixture = TestBed.createComponent(AnimalManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
