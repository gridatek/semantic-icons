# @semantic-icons/tabler-icons/outline

The outline entry point of [Tabler Icons](../README.md) provides [5,701 components](src/index.ts) from [@tabler/icons v3.60.0](https://www.npmjs.com/package/@tabler/icons/v/3.60.0).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/tabler-icons
```

```ts
import { Component } from '@angular/core';

import { SiHeartIcon } from '@semantic-icons/tabler-icons/outline';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiHeartIcon],
  template: `
    <span>
      <svg siHeartIcon width="24" height="24"></svg>
      Favorites
    </span>
  `,
})
export class IconExampleComponent {}
```

The heart uses `currentColor` for its stroke. Set `stroke-width="1.5"` for a lighter line or import from `/filled` for a solid heart.
