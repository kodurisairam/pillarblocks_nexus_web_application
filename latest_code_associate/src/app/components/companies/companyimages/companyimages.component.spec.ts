import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyimagesComponent } from './companyimages.component';

describe('CompanyimagesComponent', () => {
  let component: CompanyimagesComponent;
  let fixture: ComponentFixture<CompanyimagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompanyimagesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompanyimagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
