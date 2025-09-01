import { ApplicationRef, DoBootstrap, Injector, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { environment } from '../environments/environment';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { AppShadow } from './app.shadow';
import { createCustomElement } from '@angular/elements';
import { Home } from './home/home';
import { Sub1 } from './sub1/sub1';
import { APP_BASE_HREF, CommonModule } from '@angular/common';


@NgModule({
  declarations: [
    App,
    AppShadow,
    Home,
    Sub1
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  exports: [
    AppShadow
  ],
  providers: [
    { provide: APP_BASE_HREF, useValue: '/mfe1/' }
  ],
  bootstrap: environment.production ? [] : [App]
})
export class AppModule implements DoBootstrap {
  constructor(private injector: Injector) {}

  ngDoBootstrap(appRef:ApplicationRef) {
    if (environment.production) {
      const element = createCustomElement(AppShadow, { injector: this.injector });
      customElements.define('mfe-one', element);
    }
  }

}
