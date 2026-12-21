import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SiArrowLeftIcon, SiHeartIcon } from '@semantic-icons/lucide-icons';

import { CopyButton } from '../copy-button';

@Component({
  selector: 'app-guide',
  imports: [RouterLink, CopyButton, SiHeartIcon, SiArrowLeftIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="guide wrap">
      <a class="back" routerLink="/">
        <svg siArrowLeftIcon></svg>
        Icon explorer
      </a>
      <h1>Get started</h1>
      <p>
        Each icon is a standalone Angular component. Install just the library
        you need. The packages declare Angular 17.1 or later as a peer
        dependency.
      </p>
      <h2>1. Install a library</h2>
      <p>
        This example uses Lucide. Open any icon in the explorer to find its
        package and exact import path.
      </p>
      <div class="install">
        <code>{{ install }}</code>
        <app-copy-button [value]="install" />
      </div>
      <h2>2. Import the icon</h2>
      <p>
        Add the class to your component’s imports. Put the matching attribute on
        a native SVG element. Capitalization matters in both places.
      </p>
      <div class="code-tools">
        <strong>favorite.ts</strong>
        <app-copy-button [value]="code" label="Copy code" />
      </div>
      <pre><code>{{code}}</code></pre>
      <div class="stage">
        <svg siHeartIcon width="24" height="24" color="#7545e9"></svg>
        Favorites
      </div>
      <h2>3. Customize the SVG</h2>
      <p>
        Set width and height in pixels. Many icons inherit the CSS text color
        through
        <code>currentColor</code>
        . Stroke icons also accept a stroke width. Flags and brand logos can
        have their own colors.
      </p>
      <h2>Accessibility</h2>
      <p>
        Decorative icons are hidden from screen readers by default. Label an
        icon-only button with
        <code>aria-label</code>
        . For an informative SVG, set
        <code>[ariaHidden]="false"</code>
        , give it
        <code>role="img"</code>
        and supply a descriptive label.
      </p>
      <h2>Styles and naming</h2>
      <p>
        For multi-style libraries, select the style before copying the import.
        Use one style per selector in a component. Simple Icons preserves brand
        capitalization, including
        <code>SiGitHubIcon</code>
        .
      </p>
      <a class="back" routerLink="/">
        <svg siArrowLeftIcon></svg>
        Browse all icons
      </a>
    </article>
  `,
})
export class Guide {
  protected readonly install = 'npm install @semantic-icons/lucide-icons';
  protected readonly code = `import { Component } from '@angular/core';
import { SiHeartIcon } from '@semantic-icons/lucide-icons';

@Component({
  selector: 'app-favorite',
  standalone: true,
  imports: [SiHeartIcon],
  template: \`
    <svg siHeartIcon width="24" height="24" color="#7545e9"></svg>
    Favorites
  \`,
})
export class Favorite {}`;
}
