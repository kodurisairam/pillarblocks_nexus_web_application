import { TestBed } from '@angular/core/testing';

import { PropertyListingsGuard } from './property-listings.guard';

describe('PropertyListingsGuard', () => {
  let guard: PropertyListingsGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(PropertyListingsGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
