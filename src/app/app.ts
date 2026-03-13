import { Component } from '@angular/core';
import { PersonasListComponent } from './components/personas-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PersonasListComponent],
  template: `<app-personas-list></app-personas-list>`,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 50%, #fce7f3 100%);
      padding: 2rem 0;
    }
  `]
})
export class AppComponent {}