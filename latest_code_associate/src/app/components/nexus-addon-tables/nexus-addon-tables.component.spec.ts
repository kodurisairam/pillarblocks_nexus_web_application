import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NexusAddonTablesComponent } from './nexus-addon-tables.component';

describe('NexusAddonTablesComponent', () => {
  let component: NexusAddonTablesComponent;
  let fixture: ComponentFixture<NexusAddonTablesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NexusAddonTablesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NexusAddonTablesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
