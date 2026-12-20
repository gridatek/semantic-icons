# @semantic-icons/fontawesome/full/solid

The full solid entry point of [Font Awesome Free](../../README.md) provides [2,001 components](src/index.ts) from [@fortawesome/fontawesome-free v7.3.1](https://www.npmjs.com/package/@fortawesome/fontawesome-free/v/7.3.1).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/fontawesome
```

```ts
import { Component } from '@angular/core';

import { SiCubeIcon } from '@semantic-icons/fontawesome/full/solid';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiCubeIcon],
  template: `
    <span>
      <svg siCubeIcon width="24" height="24"></svg>
      Products
    </span>
  `,
})
export class IconExampleComponent {}
```

The cube icon uses a 640 by 640 canvas. Switch to `/cropped/solid` to change the padding while keeping the same class and selector.
