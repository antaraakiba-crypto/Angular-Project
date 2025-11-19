import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { provideAnimations } from '@angular/platform-browser/animations';

import { DragDropModule } from '@angular/cdk/drag-drop'; 

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    
    provideAnimations(), 
    importProvidersFrom(DragDropModule) 
  ]
};