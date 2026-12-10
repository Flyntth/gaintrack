import { TestBed } from '@angular/core/testing';

import { PerformedSets } from './performed-sets';

describe('PerformedSets', () => {
  let service: PerformedSets;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PerformedSets);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
