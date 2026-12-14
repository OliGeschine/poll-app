import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create the header component', () => {
    expect(component).toBeTruthy();
  });

  it('should render a semantic header element', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('header')).not.toBeNull();
  });

  it('should render the application logo', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('img.logo')).not.toBeNull();
  });

  it('should use the correct logo asset', () => {
    const element = fixture.nativeElement as HTMLElement;
    const logo = element.querySelector('img.logo');

    expect(logo?.getAttribute('src')).toBe('assets/images/logo.svg');
  });

  it('should provide an alternative text for the logo', () => {
    const element = fixture.nativeElement as HTMLElement;
    const logo = element.querySelector('img.logo');

    expect(logo?.getAttribute('alt')).toBe('Poll App');
  });

  it('should define the correct logo dimensions', () => {
    const element = fixture.nativeElement as HTMLElement;
    const logo = element.querySelector('img.logo');

    expect(logo?.getAttribute('width')).toBe('119');
    expect(logo?.getAttribute('height')).toBe('50');
  });

  it('should link the logo to the home page', () => {
    const element = fixture.nativeElement as HTMLElement;
    const link = element.querySelector('a.logo-link');

    expect(link?.getAttribute('href')).toBe('/');
  });

  it('should provide an accessible label for the logo link', () => {
    const element = fixture.nativeElement as HTMLElement;
    const link = element.querySelector('a.logo-link');

    expect(link?.getAttribute('aria-label')).toBe('Poll App – Home');
  });
});