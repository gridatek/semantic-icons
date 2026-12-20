# @semantic-icons/circle-flags/other

The other flags entry point of [Circle Flags](../README.md) provides [14 components](src/index.ts) from [circle-flags v2.8.3](https://www.npmjs.com/package/circle-flags/v/2.8.3).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/circle-flags
```

```ts
import { Component } from '@angular/core';

import { SiEarthFlagIcon } from '@semantic-icons/circle-flags/other';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiEarthFlagIcon],
  template: `
    <span>
      <svg siEarthFlagIcon width="24" height="24"></svg>
      Worldwide
    </span>
  `,
})
export class IconExampleComponent {}
```

The `siEarthFlagIcon` attribute selects the Earth flag. Keep the text label so the meaning is clear.
