import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { provideSemanticComponents } from '@semantic-components/ui';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideSemanticComponents(),
    provideRouter([
      {
        path: '',
        loadComponent: () =>
          import('./explorer/explorer').then((m) => m.Explorer),
        title: 'Icon explorer · Semantic Icons',
      },
      {
        path: 'guide',
        loadComponent: () => import('./guide/guide').then((m) => m.Guide),
        title: 'Getting started · Semantic Icons',
      },
      { path: '**', redirectTo: '' },
    ]),
  ],
};
