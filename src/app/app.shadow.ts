import { Component, signal, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-shadow-root',
  template: `<app-root></app-root>`,
  standalone: false,
  encapsulation: ViewEncapsulation.ShadowDom
})
export class AppShadow {
}
