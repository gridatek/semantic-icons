# @semantic-icons/material-design-icons/two-tone

The two-tone entry point of [Material Design Icons](../README.md) provides [2,122 components](src/index.ts) from [@material-design-icons/svg v0.14.15](https://www.npmjs.com/package/@material-design-icons/svg/v/0.14.15).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/material-design-icons
```

```ts
import { Component } from '@angular/core';

import { SiHomeIcon } from '@semantic-icons/material-design-icons/two-tone';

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

The home icon uses a partially transparent path for the second tone. Add `fill="currentColor"` to the SVG to follow the text color.
