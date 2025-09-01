import { platformBrowser } from '@angular/platform-browser';
import { AppModule } from './app/app-module';
import { Router } from '@angular/router';

platformBrowser().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true,
}).then(
  moduleRef => {
    const router = moduleRef.injector.get(Router);
    router.initialNavigation();
  }
)
  .catch(err => console.error(err));
