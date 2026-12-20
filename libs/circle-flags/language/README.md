# @semantic-icons/circle-flags/language

The language entry point of [Circle Flags](../README.md) provides [201 components](src/index.ts) from [circle-flags v2.8.3](https://www.npmjs.com/package/circle-flags/v/2.8.3).

Install the parent package once. Use the full entry point in your Angular import.

```sh
npm install @semantic-icons/circle-flags
```

```ts
import { Component } from '@angular/core';

import { SiEnFlagIcon } from '@semantic-icons/circle-flags/language';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiEnFlagIcon],
  template: `
    <span>
      <svg siEnFlagIcon width="24" height="24"></svg>
      English
    </span>
  `,
})
export class IconExampleComponent {}
```

The `siEnFlagIcon` attribute selects the English language flag. Keep the text label so the meaning is clear.
