import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Attorney } from './attorney';

describe('Attorney', () => {
  let component: Attorney;
  let fixture: ComponentFixture<Attorney>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Attorney]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Attorney);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
