import { TestBed } from '@angular/core/testing';

import { TempControl } from './temp-control';

describe('TempControl', () => {
  let service: TempControl;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TempControl);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
