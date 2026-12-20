# @semantic-icons/heroicons/24/outline

The 24 px outline entry point of [Heroicons](../../README.md) provides [324 components](src/index.ts) from [heroicons v2.2.0](https://www.npmjs.com/package/heroicons/v/2.2.0).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/heroicons
```

```ts
import { Component } from '@angular/core';

import { SiBeakerIcon } from '@semantic-icons/heroicons/24/outline';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiBeakerIcon],
  template: `
    <span>
      <svg siBeakerIcon width="24" height="24"></svg>
      Experiments
    </span>
  `,
})
export class IconExampleComponent {}
```

The outline beaker uses a stroke width of `1.5`. Add `stroke-width="2"` on the SVG to make the stroke heavier.
