import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardExhibitsComponent } from './dashboard-exhibits.component';

describe('DashboardExhibitsComponent', () => {
  let component: DashboardExhibitsComponent;
  let fixture: ComponentFixture<DashboardExhibitsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DashboardExhibitsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DashboardExhibitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
