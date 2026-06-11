import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Std5Component } from './std5.component';

describe('Std5Component', () => {
  let component: Std5Component;
  let fixture: ComponentFixture<Std5Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Std5Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Std5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
