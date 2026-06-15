import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Metro } from './metro';

describe('Metro', () => {
  let component: Metro;
  let fixture: ComponentFixture<Metro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Metro],
    }).compileComponents();

    fixture = TestBed.createComponent(Metro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
