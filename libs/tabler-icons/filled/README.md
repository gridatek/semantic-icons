# @semantic-icons/tabler-icons/filled

The filled entry point of [Tabler Icons](../README.md) provides [1,376 components](src/index.ts) from [@tabler/icons v3.60.0](https://www.npmjs.com/package/@tabler/icons/v/3.60.0).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/tabler-icons
```

```ts
import { Component } from '@angular/core';

import { SiHeartIcon } from '@semantic-icons/tabler-icons/filled';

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

The heart inherits its fill from the surrounding text color. For an outline heart, change the import to `@semantic-icons/tabler-icons/outline`.
