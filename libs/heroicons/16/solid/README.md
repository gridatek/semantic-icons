# @semantic-icons/heroicons/16/solid

The 16 px solid entry point of [Heroicons](../../README.md) provides [316 components](src/index.ts) from [heroicons v2.2.0](https://www.npmjs.com/package/heroicons/v/2.2.0).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/heroicons
```

```ts
import { Component } from '@angular/core';

import { SiBeakerIcon } from '@semantic-icons/heroicons/16/solid';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiBeakerIcon],
  template: `
    <span>
      <svg siBeakerIcon width="16" height="16"></svg>
      Experiments
    </span>
  `,
})
export class IconExampleComponent {}
```

The beaker uses a 16 by 16 view box. For a larger design, try `/20/solid` or `/24/solid` and adjust both dimensions.
