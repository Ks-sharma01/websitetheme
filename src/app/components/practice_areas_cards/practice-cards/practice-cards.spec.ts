import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PracticeCards } from './practice-cards';

describe('PracticeCards', () => {
  let component: PracticeCards;
  let fixture: ComponentFixture<PracticeCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PracticeCards]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PracticeCards);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
