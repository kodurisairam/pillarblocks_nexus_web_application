import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbSearchPropertiesComponent } from './mb-search-properties.component';

describe('MbSearchPropertiesComponent', () => {
  let component: MbSearchPropertiesComponent;
  let fixture: ComponentFixture<MbSearchPropertiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MbSearchPropertiesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MbSearchPropertiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
