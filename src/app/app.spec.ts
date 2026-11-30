
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();

    // Create the component before every test
    fixture = TestBed.createComponent(App);

    // Update the component and render its template
    fixture.detectChanges();
  });

  it('should create the app', () => {
    const app = fixture.componentInstance;

    expect(app).toBeTruthy();
  });

  it('should render Task Manager component', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('app-task-manager')
    ).not.toBeNull();
  });
});
