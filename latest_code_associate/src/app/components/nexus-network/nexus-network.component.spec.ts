import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NexusNetworkComponent } from './nexus-network.component';

describe('NexusNetworkComponent', () => {
  let component: NexusNetworkComponent;
  let fixture: ComponentFixture<NexusNetworkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NexusNetworkComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NexusNetworkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
