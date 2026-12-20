# @semantic-icons/fontawesome/cropped/brands

The cropped brands entry point of [Font Awesome Free](../../README.md) provides [609 components](src/index.ts) from [@fortawesome/fontawesome-free v7.3.1](https://www.npmjs.com/package/@fortawesome/fontawesome-free/v/7.3.1).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/fontawesome
```

```ts
import { Component } from '@angular/core';

import { SiGithubIcon } from '@semantic-icons/fontawesome/cropped/brands';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiGithubIcon],
  template: `
    <span>
      <svg siGithubIcon width="24" height="24"></svg>
      GitHub
    </span>
  `,
})
export class IconExampleComponent {}
```

The github icon uses a 512 by 512 canvas. Switch to `/full/brands` to change the padding while keeping the same class and selector.
