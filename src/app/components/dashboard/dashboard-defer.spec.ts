/// <reference types="jasmine" />

import {
  ComponentFixture,
  TestBed,
  DeferBlockBehavior,
  DeferBlockState
} from '@angular/core/testing';

import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { By } from '@angular/platform-browser';

import { DashboardComponent } from './dashboard.component';
import { EventService } from '../../services/event.service';
import { RsvpService } from '../../services/rsvp.service';
import { Event } from '../../models/event';

/* ========================================
   EVENTOPIA - DEFERRED COMPONENT TESTING

   Verifies deferred rendering, loading
   states and error handling.
======================================== */

describe('Dashboard Deferred Rendering', () => {

  let fixture: ComponentFixture<DashboardComponent>;
  let component: DashboardComponent;

  let eventService: jasmine.SpyObj<EventService>;
  let rsvpService: jasmine.SpyObj<RsvpService>;

  /* ========================================
     MOCK EVENT DATA
  ======================================== */

  const mockEvent: Event = {
    id: 'defer-event-001',
    title: 'Eventopia Production Launch',
    category: 'Celebration',
    startDate: '2099-12-15',
    endDate: '2099-12-15',
    time: '18:00',
    location: 'Toronto',
    description: 'Testing deferred component rendering.',
    capacity: 50,
    createdAt: '2026-12-02T10:00:00',
    status: 'Open'
  };

  /* ========================================
     TEST CONFIGURATION
  ======================================== */

  beforeEach(async () => {

    eventService = jasmine.createSpyObj('EventService', [
      'getEvents',
      'addEvent',
      'updateEvent',
      'deleteEvent'
    ]);

    rsvpService = jasmine.createSpyObj('RsvpService', [
      'addRsvp',
      'simulateHttpError'
    ]);

    eventService.getEvents.and.returnValue([mockEvent]);

    await TestBed.configureTestingModule({

      imports: [DashboardComponent],

      providers: [
        provideNoopAnimations(),
        { provide: EventService, useValue: eventService },
        { provide: RsvpService, useValue: rsvpService }
      ],

      deferBlockBehavior: DeferBlockBehavior.Manual

    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  /* ========================================
     TEST 1: INITIAL DASHBOARD RENDERING
  ======================================== */

  it('should not render either form initially', () => {

    expect(
      fixture.debugElement.query(By.css('app-event-form'))
    ).toBeNull();

    expect(
      fixture.debugElement.query(By.css('app-rsvp-form'))
    ).toBeNull();

    expect(
      fixture.debugElement.query(By.css('.dashboard-main'))
    ).not.toBeNull();

  });

  /* ========================================
     TEST 2: EVENT FORM DEFERRED RENDERING
  ======================================== */

  it('should render the Event Form after deferred loading', async () => {

    const createButton = fixture.debugElement.query(
      By.css('.header-button')
    );

    createButton.nativeElement.click();

    fixture.detectChanges();

    expect(component.showEventForm).toBeTrue();

    const blocks = await fixture.getDeferBlocks();

    expect(blocks.length).toBe(1);

    await blocks[0].render(DeferBlockState.Complete);

    fixture.detectChanges();

    expect(
      fixture.debugElement.query(By.css('app-event-form'))
    ).not.toBeNull();

  });

  /* ========================================
     TEST 3: EVENT FORM LOADING STATE
  ======================================== */

  it('should display the Event Form loading message', async () => {

    component.openEventForm();

    fixture.detectChanges();

    const blocks = await fixture.getDeferBlocks();

    await blocks[0].render(DeferBlockState.Loading);

    fixture.detectChanges();

    const loadingMessage = fixture.debugElement.query(
      By.css('[role="status"]')
    );

    expect(loadingMessage).not.toBeNull();

    expect(loadingMessage.nativeElement.textContent)
      .toContain('Loading Event Form...');

  });

  /* ========================================
     TEST 4: EVENT FORM ERROR STATE
  ======================================== */

  it('should display an error when the Event Form fails to load', async () => {

    component.openEventForm();

    fixture.detectChanges();

    const blocks = await fixture.getDeferBlocks();

    await blocks[0].render(DeferBlockState.Error);

    fixture.detectChanges();

    const errorMessage = fixture.debugElement.query(
      By.css('[role="alert"]')
    );

    expect(errorMessage).not.toBeNull();

    expect(errorMessage.nativeElement.textContent)
      .toContain('Unable to load the Event Form.');

  });

  /* ========================================
     TEST 5: RSVP FORM DEFERRED RENDERING
  ======================================== */

  it('should render the RSVP Form after deferred loading', async () => {

    component.openRsvpForm(mockEvent);

    fixture.detectChanges();

    expect(component.showRsvpForm).toBeTrue();

    const blocks = await fixture.getDeferBlocks();

    expect(blocks.length).toBe(1);

    await blocks[0].render(DeferBlockState.Complete);

    fixture.detectChanges();

    const rsvpForm = fixture.debugElement.query(
      By.css('app-rsvp-form')
    );

    expect(rsvpForm).not.toBeNull();

    expect(rsvpForm.componentInstance.event)
      .toEqual(mockEvent);

  });

  /* ========================================
     TEST 6: RSVP FORM LOADING STATE
  ======================================== */

  it('should display the RSVP Form loading message', async () => {

    component.openRsvpForm(mockEvent);

    fixture.detectChanges();

    const blocks = await fixture.getDeferBlocks();

    await blocks[0].render(DeferBlockState.Loading);

    fixture.detectChanges();

    const loadingMessage = fixture.debugElement.query(
      By.css('[role="status"]')
    );

    expect(loadingMessage).not.toBeNull();

    expect(loadingMessage.nativeElement.textContent)
      .toContain('Loading RSVP Form...');

  });

  /* ========================================
     TEST 7: RSVP FORM ERROR STATE
  ======================================== */

  it('should display an error when the RSVP Form fails to load', async () => {

    component.openRsvpForm(mockEvent);

    fixture.detectChanges();

    const blocks = await fixture.getDeferBlocks();

    await blocks[0].render(DeferBlockState.Error);

    fixture.detectChanges();

    const errorMessage = fixture.debugElement.query(
      By.css('[role="alert"]')
    );

    expect(errorMessage).not.toBeNull();

    expect(errorMessage.nativeElement.textContent)
      .toContain('Unable to load the RSVP Form.');

  });

});