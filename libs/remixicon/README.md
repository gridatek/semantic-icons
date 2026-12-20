# @semantic-icons/remixicon

[Remix Icon](https://www.npmjs.com/package/remixicon) for Angular. Remix Icon offers line and fill designs from a single import path.

Generated from [remixicon v4.9.1](https://www.npmjs.com/package/remixicon/v/4.9.1). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/remixicon
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiHeartLineIcon } from '@semantic-icons/remixicon';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiHeartLineIcon],
  template: `
    <span>
      <svg siHeartLineIcon width="24" height="24"></svg>
      Favorites
    </span>
  `,
})
export class IconExampleComponent {}
```

The SVG is decorative by default. The adjacent text conveys its meaning.

Browse the [3,229 exported components](https://github.com/gridatek/semantic-icons/blob/main/libs/remixicon/src/index.ts) to find another icon.

For a filled heart, use `SiHeartFillIcon` and `siHeartFillIcon`. The line and fill versions both use `currentColor` for the SVG fill.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Remix Icon](https://www.npmjs.com/package/remixicon) for the original artwork and its terms.
