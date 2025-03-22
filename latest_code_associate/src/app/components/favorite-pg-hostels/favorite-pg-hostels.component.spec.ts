import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavoritePgHostelsComponent } from './favorite-pg-hostels.component';

describe('FavoritePgHostelsComponent', () => {
  let component: FavoritePgHostelsComponent;
  let fixture: ComponentFixture<FavoritePgHostelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FavoritePgHostelsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FavoritePgHostelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
