import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Painelbutton } from './painelbutton';

describe('Painelbutton', () => {
  let component: Painelbutton;
  let fixture: ComponentFixture<Painelbutton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Painelbutton],
    }).compileComponents();

    fixture = TestBed.createComponent(Painelbutton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
