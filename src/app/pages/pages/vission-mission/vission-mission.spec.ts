import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VissionMission } from './vission-mission';

describe('VissionMission', () => {
  let component: VissionMission;
  let fixture: ComponentFixture<VissionMission>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VissionMission]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VissionMission);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
