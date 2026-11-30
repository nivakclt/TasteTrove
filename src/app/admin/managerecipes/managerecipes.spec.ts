import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Managerecipes } from './managerecipes';

describe('Managerecipes', () => {
  let component: Managerecipes;
  let fixture: ComponentFixture<Managerecipes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Managerecipes],
    }).compileComponents();

    fixture = TestBed.createComponent(Managerecipes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
