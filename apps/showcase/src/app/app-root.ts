import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { ScButton } from '@semantic-components/ui';
import {
  SiBookOpenIcon,
  SiHeartIcon,
  SiMoonIcon,
  SiSunIcon,
} from '@semantic-icons/lucide-icons';

import { Preferences } from './preferences';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ScButton,
    SiMoonIcon,
    SiSunIcon,
    SiHeartIcon,
    SiBookOpenIcon,
  ],
  template: `
    <a class="skip" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="wordmark" routerLink="/">
          <img src="mark.svg" alt="" width="34" height="34" />
          Semantic Icons
        </a>
        <nav aria-label="Primary">
          <a
            [routerLinkActiveOptions]="{
              paths: 'exact',
              queryParams: 'ignored',
              matrixParams: 'ignored',
              fragment: 'ignored',
            }"
            routerLink="/"
            routerLinkActive="current"
            ariaCurrentWhenActive="page"
          >
            Icons
          </a>
          <a
            routerLink="/guide"
            routerLinkActive="current"
            ariaCurrentWhenActive="page"
          >
            <svg siBookOpenIcon></svg>
            Get started
          </a>
        </nav>
        <div class="header-tools">
          <a
            class="favorites-link"
            [class.filled]="prefs.count()"
            [queryParams]="{ favorites: 1 }"
            [attr.aria-label]="'Favorites, ' + prefs.count()"
            routerLink="/"
          >
            <svg siHeartIcon></svg>
            <span>Favorites</span>
            @if (prefs.count()) {
              <b>{{ prefs.count() }}</b>
            }
          </a>
          <span class="divider"></span>
          <a
            class="tool github"
            href="https://github.com/gridatek/semantic-icons"
            target="_blank"
            rel="noopener"
            aria-label="GitHub"
            title="GitHub"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 .5a12 12 0 0 0-3.8 23.38c.6.1.82-.26.82-.58v-2.24c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18a4.63 4.63 0 0 1 1.23 3.22c0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.31c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z"
              />
            </svg>
          </a>
          <button
            [attr.aria-label]="prefs.dark() ? 'Light mode' : 'Dark mode'"
            (click)="prefs.dark.set(!prefs.dark())"
            scButton
            variant="ghost"
            size="icon"
          >
            @if (prefs.dark()) {
              <svg siSunIcon></svg>
            } @else {
              <svg siMoonIcon></svg>
            }
          </button>
        </div>
      </div>
    </header>
    <main id="main"><router-outlet /></main>
  `,
})
export class AppRoot {
  protected readonly prefs = inject(Preferences);
}
