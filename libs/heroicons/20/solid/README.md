# @semantic-icons/heroicons/20/solid

The 20 px solid entry point of [Heroicons](../../README.md) provides [324 components](src/index.ts) from [heroicons v2.2.0](https://www.npmjs.com/package/heroicons/v/2.2.0).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/heroicons
```

```ts
import { Component } from '@angular/core';

import { SiBeakerIcon } from '@semantic-icons/heroicons/20/solid';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiBeakerIcon],
  template: `
    <span>
      <svg siBeakerIcon width="20" height="20"></svg>
      Experiments
    </span>
  `,
})
export class IconExampleComponent {}
```

This beaker is drawn on a 20 by 20 grid. Use `/16/solid` for a smaller design or `/24/outline` for a stroked one.
