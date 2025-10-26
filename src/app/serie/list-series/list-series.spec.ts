import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListSeries } from './list-series';

describe('ListSeries', () => {
  let component: ListSeries;
  let fixture: ComponentFixture<ListSeries>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListSeries]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListSeries);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

