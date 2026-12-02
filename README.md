# 🎉 Eventopia

### Plan it. Create it. Celebrate it!

![Angular](https://img.shields.io/badge/Angular-19-DD0031)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6)
![Angular Material](https://img.shields.io/badge/Angular_Material-19-purple)
![Tests](https://img.shields.io/badge/Tests-138%2F138-success)
![Coverage](https://img.shields.io/badge/Statement_Coverage-99.56%25-success)
![Production](https://img.shields.io/badge/Production_Build-Passing-success)
![Optimization](https://img.shields.io/badge/Initial_Bundle_Reduction-58.34%25-blue)

---

## 📌 Project Overview

**Eventopia** is a modern event-planning web application developed
with Angular, TypeScript, and Angular Material.

Originally developed for **Angular Assignment 4**, Eventopia has
been enhanced for **Angular Assignment 5 — Unit Testing,
Performance Optimization, and Production Readiness**.

The application helps users create, organize, manage, and
celebrate events through a colourful, responsive interface.

### 👩‍💻 Developer

**Sheila Mae Dalisay-Duremdes**

Individual Angular Development Project

---

## 🎯 Why I Selected Eventopia

I selected Eventopia for Assignment 5 because it provides a
strong foundation for comprehensive testing and performance
optimization.

The application contains multiple components, services,
reactive forms, template-driven forms, custom validators,
directives, pipes, and browser-based data persistence.

These features provided meaningful opportunities to test
application behaviour, isolate dependencies, verify error
handling, improve JavaScript loading, and prepare an existing
Angular application for production.

My objective was to improve reliability, maintainability,
and performance while preserving Eventopia's original design
and functionality.

---

## ✨ Features

### 📅 Event Management

- Create events using a reactive form.
- Edit existing event information.
- Delete events with confirmation.
- Display events in organized cards.
- View total, upcoming, and completed event statistics.

### 💌 RSVP Management

- Submit guest responses using a template-driven form.
- Enter guest name, email, attendance, and number of guests.
- Include an optional message for the event organizer.
- Save RSVP submissions for individual events.

### ✅ Form Validation

- Required-field validation.
- Email format validation.
- Minimum and maximum field constraints.
- Custom validator to prevent duplicate event titles.
- Custom date-range validator.
- User-friendly validation messages.

### 🎨 Angular Material

The interface uses Angular Material components, including:

- Form fields and inputs
- Select menus
- Date pickers
- Buttons and icons
- Cards
- Snackbar notifications

### 💾 Data Persistence

Eventopia uses browser `localStorage` to save event and RSVP
information.

Saved information remains available after refreshing the
application on the same browser and origin, unless the
browser's site data is cleared.

### ⚠️ Error Handling

- Simulated HTTP 503 Service Unavailable error.
- Friendly success and failure notifications.
- RSVP form remains open when saving fails.
- Guest information is preserved for retrying.
- Deferred component loading and error messages.

**Note:** HTTP errors are simulated for demonstration.
Eventopia does not currently use a live backend API.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Angular 19 | Front-end application framework |
| TypeScript 5.7 | Application logic and type safety |
| Angular Material 19 | User interface components |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| Reactive Forms | Event creation and editing |
| Template-Driven Forms | RSVP submissions |
| Angular Router | Application navigation |
| Angular @defer | Deferred component loading |
| Jasmine | Automated testing framework |
| Karma | Browser-based test runner |
| ChromeHeadless | Automated browser testing |
| localStorage | Browser-based data persistence |
| Node.js 22 | Development environment |
| Git & GitHub | Version control and project hosting |

---

## 🚀 Installation and Setup

### Prerequisites

- Node.js 22
- npm
- Angular CLI 19
- Google Chrome
- Git

The application was tested using:

- Node.js v22.23.5
- npm v10.9.9
- Angular CLI v19.2.27
- Angular v19.2.25
- macOS

### 1. Clone the Repository

```bash
git clone https://github.com/SheRock-ops/AngularApp4.git
cd AngularApp4
```

### 2. Install Dependencies

```bash
npm ci
```

### 3. Start the Development Server

```bash
npx ng serve
```

Open:

http://localhost:4200

The application automatically redirects to the dashboard.

---

## 🏗️ Application Architecture

Eventopia uses Angular standalone components and separates
presentation, application logic, validation, and data
persistence into dedicated files.

### Core Components

| Component | Responsibility |
|---|---|
| AppComponent | Root application and router outlet |
| DashboardComponent | Event management and statistics |
| EventCardComponent | Individual event presentation |
| EventFormComponent | Reactive create and edit form |
| RsvpFormComponent | Template-driven RSVP form |

### Services

| Service | Responsibility |
|---|---|
| EventService | Event CRUD operations and persistence |
| RsvpService | RSVP persistence and simulated errors |

### Additional Angular Features

- Event model and TypeScript interfaces.
- Event status pipe.
- Event highlight directive.
- Custom form validators.
- Dependency injection.
- Lazy-loaded application routing.
- Deferred component rendering.

---

# 🧪 Assignment 5 — Automated Testing

## Testing Strategy

The testing strategy focuses on verifying actual application
behaviour rather than simply checking whether components
can be instantiated.

Tests include:

- Component unit testing.
- Service unit testing.
- Reactive form validation.
- Template-driven form validation.
- Custom pipe and directive testing.
- Routed component integration testing.
- Dependency mocking.
- Error-handling scenarios.
- Boundary value testing.
- Deferred rendering integration testing.

---

## 📋 Test Suite Coverage

| Test Suite | Testing Focus |
|---|---|
| app.component.spec.ts | Root component, branding, routing and navigation |
| dashboard.component.spec.ts | CRUD operations, statistics, RSVP handling and boundary values |
| dashboard-defer.spec.ts | Deferred forms, loading states and error states |
| event-card.component.spec.ts | Event presentation and user actions |
| event-form.component.spec.ts | Reactive forms and custom validation |
| rsvp-form.component.spec.ts | Template-driven forms and RSVP validation |
| event.service.spec.ts | CRUD, persistence and storage errors |
| rsvp.service.spec.ts | RSVP persistence and service errors |
| event-status.pipe.spec.ts | Event status transformation |
| event-highlight.directive.spec.ts | Event highlighting behaviour |

---

## 🎭 Mocking and Dependency Isolation

Jasmine spy objects and Angular dependency injection were used
to isolate application components from external dependencies.

Testing techniques include:

- jasmine.createSpyObj()
- spyOn()
- useValue dependency providers
- and.returnValue()
- and.throwError()
- toHaveBeenCalledWith()
- toHaveBeenCalledTimes()

### Dashboard Service Mocking

EventService and RsvpService are replaced with mock services
during isolated dashboard testing.

This allows event creation, updating, deletion, RSVP
submission, and error handling to be tested independently
of browser storage.

### Browser Storage Mocking

Storage.prototype.getItem and Storage.prototype.setItem
are mocked to verify:

- Correct JSON serialization.
- Retrieval of saved events.
- Empty storage behaviour.
- Invalid JSON handling.
- Invalid storage formats.
- Storage failure propagation.

### Error-Handling Testing

Tests verify that the application responds appropriately to:

- Event creation failures.
- Event deletion failures.
- RSVP storage failures.
- Simulated HTTP 503 errors.
- Cancelled deletion requests.
- Deferred component loading errors.

---

## 📐 Boundary Value Testing

A boundary test verifies that an event ending on the current
date remains classified as upcoming rather than completed.

The date parsing test directly calls the application's
parseDate() method instead of duplicating its implementation.

These improvements ensure that tests verify actual
application logic and meaningful edge cases.

---

## 🧭 Routed Component Testing

Angular RouterTestingHarness is used to verify:

- Default navigation redirects to the dashboard.
- The dashboard component renders correctly.
- Application branding appears after navigation.
- Unknown routes redirect to the dashboard.
- The dashboard route uses loadComponent rather than an
  eagerly loaded component reference.

---

## ⏳ Deferred Rendering Integration Testing

A dedicated integration test suite verifies the actual
dashboard template without replacing its HTML.

Angular testing utilities include:

- DeferBlockBehavior.Manual
- DeferBlockState.Complete
- DeferBlockState.Loading
- DeferBlockState.Error

Seven integration tests verify:

1. Neither form is rendered initially.
2. The Event Form renders after deferred loading.
3. The Event Form displays its loading message.
4. The Event Form displays its error message.
5. The RSVP Form renders after deferred loading.
6. The RSVP Form displays its loading message.
7. The RSVP Form displays its error message.

These tests verify simulated rendering states.
Actual JavaScript network loading was evaluated separately
using Chrome Developer Tools.

---

## ▶️ Running Automated Tests

### Interactive Testing

```bash
npx ng test
```

### Headless Testing

```bash
npx ng test --watch=false --browsers=ChromeHeadless
```

### Testing with Code Coverage

```bash
npx ng test --watch=false --code-coverage --browsers=ChromeHeadless
```

The generated coverage report is available in the
coverage directory.

---

## 📊 Final Automated Testing Results

**Verification date: December 2, 2026**

| Metric | Result |
|---|---:|
| Total automated tests | 138 |
| Passed | 138 |
| Failed | 0 |
| Test success rate | 100% |

### Code Coverage

| Coverage Type | Result | Covered |
|---|---:|---:|
| Statements | 99.56% | 230/231 |
| Branches | 95.38% | 62/65 |
| Functions | 100% | 54/54 |
| Lines | 99.56% | 228/229 |

### Testing Progress

| Development Stage | Passing Tests |
|---|---:|
| Original baseline | 124 |
| After routing improvements | 130 |
| After boundary testing | 131 |
| After deferred rendering tests | 138 |

The final test suite contains 14 more passing tests than
the original baseline.

All 138 tests passed without failures.

Although function coverage reached 100%, statement, branch,
and line coverage remain slightly below 100%.

---

# ⚡ Performance Optimization

## 1. Lazy-Loaded Routing

The root application was refactored to use RouterOutlet
instead of directly importing the dashboard component.

The dashboard is now loaded through Angular's loadComponent
routing configuration.

```typescript
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./components/dashboard/dashboard.component')
        .then(m => m.DashboardComponent)
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
```

### Benefits

- Separates the dashboard from the initial application bundle.
- Enables route-based code splitting.
- Supports future application expansion.
- Reduces the size of the initial entry bundles.

The dashboard is still required during the default
navigation, so its lazy chunk must be downloaded when
the dashboard route is activated.

---

## 2. Deferred Component Loading

Angular @defer blocks were implemented for:

- EventFormComponent
- RsvpFormComponent

The forms are loaded when the user requests them instead
of being rendered as part of the initial dashboard.

### Event Form Example

```html
@defer (when showEventForm) {
  <app-event-form
    [existingEvents]="events"
    [eventToEdit]="eventToEdit"
    (eventSaved)="saveEvent($event)"
    (cancelled)="closeEventForm()">
  </app-event-form>
} @loading {
  <p role="status">Loading Event Form...</p>
} @error {
  <p role="alert">
    Unable to load the Event Form.
    Please refresh the page and try again.
  </p>
}
```

### Benefits

- Loads form-related code when needed.
- Separates form dependencies into additional chunks.
- Provides accessible loading and error messages.
- Avoids downloading all form-related code immediately.

---

## 3. Type-Only Imports

The RSVP interface import in the dashboard was converted
to a TypeScript type-only import.

```typescript
import type { Rsvp } from
  '../rsvp-form/rsvp-form.component';
```

This clarifies that the interface is used for type checking
rather than as a runtime dependency.

---

## 4. Efficient Event List Rendering

The existing Angular @for loop uses a stable event identifier
to track individual event cards.

```html
@for (eventItem of events; track eventItem.id) {
  <app-event-card
    [event]="eventItem">
  </app-event-card>
}
```

Tracking by event ID helps Angular reuse existing DOM
elements when the event collection changes.

This existing optimization was preserved.

---

## 5. Production Build Optimization

Angular's production configuration provides:

- Ahead-of-time compilation.
- JavaScript minification.
- Tree shaking.
- CSS optimization.
- Code splitting.
- Output hashing.
- Bundle budget verification.

---

## 📈 Production Bundle Comparison

| Metric | Original Build | Optimized Build |
|---|---:|---:|
| Initial bundle size | 739.52 kB | 308.07 kB |
| Estimated initial transfer | 161.01 kB | 87.56 kB |
| Build duration | 1.891 seconds | 1.238 seconds |
| Initial bundle budget warnings | 1 | 0 |
| Lazy-loaded routing | No | Yes |
| Deferred form loading | No | Yes |

### Optimization Results

- Initial bundle reduction: 431.45 kB.
- Initial bundle percentage reduction: 58.34%.
- Estimated initial transfer reduction: 45.62%.
- Production bundle budget warnings eliminated.

### Initial Bundle Size

```text
Original    739.52 kB  ████████████████████
Optimized   308.07 kB  ████████
```

The original build exceeded its 500 kB initial bundle budget.

The optimized build successfully passed the budget check.

These figures represent Angular's initial bundle
classification, not the total size of every application
chunk or the complete dashboard network transfer.

Build durations are individual local measurements and may
vary between environments.

---

## 🌐 Browser Network Performance Verification

Chrome Developer Tools was used to verify actual deferred
JavaScript loading in the production application.

### Testing Conditions

- Google Chrome
- Local production server
- Browser cache disabled
- No network throttling
- JavaScript request filter
- Network log preserved

### Measured Results

| Metric | Before Create Event | After Create Event |
|---|---:|---:|
| JavaScript requests | 6 | 8 |
| JavaScript transferred | 147 kB | 205 kB |
| JavaScript resource size | 476 kB | 735 kB |
| Total network requests | 11 | 13 |

### Deferred JavaScript Requests

| Chunk | Transferred | HTTP Status |
|---|---:|---:|
| chunk-GOCIKSDT.js | 25.5 kB | 200 |
| chunk-OSZEDXAB.js | 33.1 kB | 200 |

Approximately 58 kB of JavaScript transfer was deferred
until the Create Event form was opened.

This confirms that the Create Event optimization works
in the local production environment.

The initial network finish time was 130 milliseconds.

The measurements are from localhost and should not be
interpreted as public deployment performance benchmarks.

The cumulative network finish time after opening the form
includes the time spent waiting before user interaction.

RSVP deferred rendering was verified through automated
integration tests, but its network transfer was not
separately measured.

---

# 📦 Production Readiness

## Creating a Production Build

```bash
npx ng build --configuration production
```

The production output is generated in:

```text
dist/angular-app4/browser/
```

## Running the Production Build Locally

```bash
npx serve -s dist/angular-app4/browser -l 8080
```

Open:

http://localhost:8080/dashboard

The static server uses SPA fallback routing so that
Angular routes can be accessed directly.

---

## 🔍 Manual Production Smoke Testing

The production build was tested manually to confirm that
the performance improvements did not introduce regressions.

| Test Case | Result |
|---|---|
| Dashboard loads successfully | PASS |
| Create Event form opens | PASS |
| Required field validation works | PASS |
| Event saves successfully | PASS |
| Dashboard statistics update | PASS |
| Edit Event works | PASS |
| RSVP form opens and submits | PASS |
| Data persists after refreshing | PASS |
| Delete Event works | PASS |
| Home and My Events navigation works | PASS |

### Manual Testing Summary

- Total checks: 10
- Passed: 10
- Failed: 0
- Success rate: 100%

---

## 📂 Supporting Evidence

Supporting test results, production build logs, and
verification reports are maintained in:

[docs/evidence/](docs/evidence/)

The evidence directory documents:

- Original automated testing results.
- Original production build results.
- Routing optimization results.
- Deferred loading optimization results.
- Boundary value testing results.
- Final automated testing results.
- Manual production smoke testing.
- Browser network performance verification.

These records allow the testing and optimization results
to be reviewed and reproduced.

---

## 🚢 Deployment Status

Eventopia has been successfully built using Angular's
production configuration and verified using a local
static production server.

Public deployment was optional for Assignment 5 and
has not been performed as part of this verification.

The generated production files can be deployed to a
static hosting service configured for Angular SPA routing.

---

## 🎓 Learning Reflection

Through Assignment 5, I strengthened my understanding of
automated testing, dependency injection, service mocking,
routing, and performance optimization.

I learned that high code coverage alone does not guarantee
meaningful testing. Tests must verify actual application
behaviour, expected outcomes, edge cases, and failure
scenarios.

I also learned how lazy-loaded routes and deferred
components affect JavaScript bundle sizes and browser
network requests.

Using Chrome Developer Tools allowed me to verify that
form-related JavaScript was downloaded when the user
opened the Create Event form.

By comparing production build results before and after
optimization, I gained practical experience in measuring
performance improvements rather than relying on assumptions.

---

## 🏆 Assignment 5 Summary

| Requirement | Result |
|---|---|
| Component testing | Completed |
| Service testing | Completed |
| Pipe and directive testing | Completed |
| Reactive form testing | Completed |
| Template-driven form testing | Completed |
| Routed component testing | Completed |
| Dependency mocking | Completed |
| Error-handling testing | Completed |
| Boundary value testing | Completed |
| Deferred rendering testing | Completed |
| Lazy-loaded routing | Completed |
| Deferred component loading | Completed |
| Production build | Successful |
| Initial bundle optimization | 58.34% reduction |
| Production budget verification | Passed |
| Automated testing | 138/138 passed |
| Manual production testing | 10/10 passed |
| Create Event network verification | Completed |
| Public deployment | Optional / Not performed |

---

## 🔮 Future Enhancements

Potential improvements include:

- Backend API and database integration.
- User authentication and personalized dashboards.
- RSVP attendee lists and attendance statistics.
- Email invitations and notifications.
- Event search, sorting, and filtering.
- Calendar integration.
- Continuous integration and automated deployment.
- Additional branch coverage.
- Public production hosting.

---

## 💜 Project Motto

*Every unforgettable moment begins with a plan.*

**Eventopia — Plan it. Create it. Celebrate it!**

---

### From Event Planning to Production Readiness

**138 Passing Tests | 99.56% Statement Coverage |
58.34% Initial Bundle Reduction**

Built with creativity, discipline, and a passion for learning.

© 2026 Eventopia. All rights reserved.
