/// <reference types="jasmine" />

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { DashboardComponent } from './components/dashboard/dashboard.component';

describe('AppComponent', () => {

  let fixture: ComponentFixture<AppComponent>;
  let app: AppComponent;
  let router: Router;

  // =========================================
  // TEST SETUP
  // =========================================

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter(routes),
        provideNoopAnimations()
      ]
    }).compileComponents();

    router = TestBed.inject(Router);

    fixture = TestBed.createComponent(AppComponent);
    app = fixture.componentInstance;
  });

  // =========================================
  // APPLICATION INITIALIZATION
  // =========================================

  it('should create the Eventopia application', () => {
    expect(app).toBeTruthy();
  });

  // =========================================
  // APPLICATION TITLE
  // =========================================

  it('should have the correct Eventopia title', () => {
    expect(app.title).toEqual('Eventopia');
  });

  // =========================================
  // APPLICATION BRANDING
  // =========================================

  it('should render the Eventopia branding', async () => {
    fixture.detectChanges();

    await router.navigateByUrl('/dashboard');
    await fixture.whenStable();

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Eventopia');
  });

  // =========================================
  // ROUTER OUTLET
  // =========================================

  it('should contain a router outlet', () => {
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('router-outlet')).not.toBeNull();
  });

});

// =========================================
// EVENTOPIA - ROUTING INTEGRATION TESTS
// =========================================

describe('Eventopia Routing', () => {

  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideNoopAnimations()
      ]
    }).compileComponents();

    router = TestBed.inject(Router);
  });

  // =========================================
  // DEFAULT ROUTE
  // =========================================

  it('should redirect the default route to dashboard', async () => {
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/', DashboardComponent);

    expect(router.url).toBe('/dashboard');
  });

  // =========================================
  // ROUTED DASHBOARD COMPONENT
  // =========================================

  it('should load the dashboard component through routing', async () => {
    const harness = await RouterTestingHarness.create();

    const dashboard = await harness.navigateByUrl(
      '/dashboard',
      DashboardComponent
    );

    expect(dashboard).toBeTruthy();
    expect(router.url).toBe('/dashboard');
  });

  // =========================================
  // ROUTED COMPONENT CONTENT
  // =========================================

  it('should display Eventopia branding after navigation', async () => {
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/dashboard', DashboardComponent);

    expect(harness.routeNativeElement?.textContent)
      .toContain('Eventopia');
  });

  // =========================================
  // WILDCARD ROUTE
  // =========================================

  it('should redirect unknown routes to dashboard', async () => {
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl(
      '/unknown-page',
      DashboardComponent
    );

    expect(router.url).toBe('/dashboard');
  });

  // =========================================
  // LAZY LOADING CONFIGURATION
  // =========================================

  it('should configure the dashboard for lazy loading', () => {
    const dashboardRoute = routes.find(
      route => route.path === 'dashboard'
    );

    expect(dashboardRoute).toBeDefined();
    expect(typeof dashboardRoute?.loadComponent).toBe('function');
    expect(dashboardRoute?.component).toBeUndefined();
  });

});