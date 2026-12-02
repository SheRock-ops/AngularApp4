import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/* ========================================
   EVENTOPIA - ROOT COMPONENT
   Supports lazy-loaded application routes.
======================================== */

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  // Application title displayed throughout Eventopia.
  title = 'Eventopia';

}