import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonGrid } from './person-view-form';

describe('PersonGrid', () => {
  let component: PersonGrid;
  let fixture: ComponentFixture<PersonGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonGrid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PersonGrid);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
