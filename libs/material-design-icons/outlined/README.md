# @semantic-icons/material-design-icons/outlined

The outlined entry point of [Material Design Icons](../README.md) provides [2,122 components](src/index.ts) from [@material-design-icons/svg v0.14.15](https://www.npmjs.com/package/@material-design-icons/svg/v/0.14.15).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/material-design-icons
```

```ts
import { Component } from '@angular/core';

import { SiHomeIcon } from '@semantic-icons/material-design-icons/outlined';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiHomeIcon],
  template: `
    <span>
      <svg siHomeIcon width="24" height="24"></svg>
      Home
    </span>
  `,
})
export class IconExampleComponent {}
```

Add `fill="currentColor"` to the SVG to match the text color. To try the filled design, change the import to `@semantic-icons/material-design-icons/filled` and keep `siHomeIcon`.
