# @semantic-icons/flag-icons/square

The square (1:1) entry point of [Flag Icons](../README.md) provides [278 components](src/index.ts) from [flag-icons v7.9.0](https://www.npmjs.com/package/flag-icons/v/7.9.0).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/flag-icons
```

```ts
import { Component } from '@angular/core';

import { SiFrFlagIcon } from '@semantic-icons/flag-icons/square';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiFrFlagIcon],
  template: `
    <span>
      <svg siFrFlagIcon width="24" height="24"></svg>
      France
    </span>
  `,
})
export class IconExampleComponent {}
```

Give the SVG equal width and height. For a 4:3 flag instead, import the same class from `/rectangle`.
