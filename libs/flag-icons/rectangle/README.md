# @semantic-icons/flag-icons/rectangle

The rectangle (4:3) entry point of [Flag Icons](../README.md) provides [278 components](src/index.ts) from [flag-icons v7.9.0](https://www.npmjs.com/package/flag-icons/v/7.9.0).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/flag-icons
```

```ts
import { Component } from '@angular/core';

import { SiFrFlagIcon } from '@semantic-icons/flag-icons/rectangle';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiFrFlagIcon],
  template: `
    <span>
      <svg siFrFlagIcon width="32" height="24"></svg>
      France
    </span>
  `,
})
export class IconExampleComponent {}
```

Keep a 4:3 aspect ratio, such as 32 by 24 pixels. To switch to a square, import from `/square` and use equal dimensions.
