import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiMethod } from './api-method';

describe('ApiMethod', () => {
  let component: ApiMethod;
  let fixture: ComponentFixture<ApiMethod>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiMethod]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApiMethod);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
