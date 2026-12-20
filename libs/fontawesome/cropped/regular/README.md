# @semantic-icons/fontawesome/cropped/regular

The cropped regular entry point of [Font Awesome Free](../../README.md) provides [273 components](src/index.ts) from [@fortawesome/fontawesome-free v7.3.1](https://www.npmjs.com/package/@fortawesome/fontawesome-free/v/7.3.1).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/fontawesome
```

```ts
import { Component } from '@angular/core';

import { SiCalendarIcon } from '@semantic-icons/fontawesome/cropped/regular';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiCalendarIcon],
  template: `
    <span>
      <svg siCalendarIcon width="24" height="24"></svg>
      Schedule
    </span>
  `,
})
export class IconExampleComponent {}
```

The calendar icon uses a 448 by 512 canvas. Switch to `/full/regular` to change the padding while keeping the same class and selector.
