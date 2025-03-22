import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavoriteListingsComponent } from './favorite-listings.component';

describe('FavoriteListingsComponent', () => {
  let component: FavoriteListingsComponent;
  let fixture: ComponentFixture<FavoriteListingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FavoriteListingsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FavoriteListingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
