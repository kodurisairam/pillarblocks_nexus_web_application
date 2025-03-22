import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterForPostPropertyComponent } from './footer-for-post-property.component';

describe('FooterForPostPropertyComponent', () => {
  let component: FooterForPostPropertyComponent;
  let fixture: ComponentFixture<FooterForPostPropertyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FooterForPostPropertyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FooterForPostPropertyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
