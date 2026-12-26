import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'bu-menu-label',
  template: `
    <p class="menu-label">
      <ng-content></ng-content>
    </p>
  `
})
export class BulmaMenuLabelComponent {
  constructor() {}
}
