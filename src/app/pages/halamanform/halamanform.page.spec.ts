import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HalamanformPage } from './halamanform.page';

describe('HalamanformPage', () => {
  let component: HalamanformPage;
  let fixture: ComponentFixture<HalamanformPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HalamanformPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
