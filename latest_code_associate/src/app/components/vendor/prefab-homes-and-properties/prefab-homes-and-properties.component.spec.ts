import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrefabHomesAndPropertiesComponent } from './prefab-homes-and-properties.component';

describe('PrefabHomesAndPropertiesComponent', () => {
  let component: PrefabHomesAndPropertiesComponent;
  let fixture: ComponentFixture<PrefabHomesAndPropertiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrefabHomesAndPropertiesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PrefabHomesAndPropertiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
