# @semantic-icons/flowbite-icons/outline

The outline entry point of [Flowbite Icons](../README.md) provides [411 components](src/index.ts) from [flowbite-icons v1.5.0](https://www.npmjs.com/package/flowbite-icons/v/1.5.0).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/flowbite-icons
```

```ts
import { Component } from '@angular/core';

import { SiHeartIcon } from '@semantic-icons/flowbite-icons/outline';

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

The heart uses `currentColor` on its inner stroke. Set the CSS `color` on the surrounding span to tint both the heart and the label.
