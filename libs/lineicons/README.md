# @semantic-icons/lineicons

[Lineicons](https://lineicons.com/icons) for Angular. This package contains the regular SVG set from Lineicons.

Generated from [lineicons v1.3.2](https://www.npmjs.com/package/lineicons/v/1.3.2). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/lineicons
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiHeartIcon } from '@semantic-icons/lineicons';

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

The SVG is decorative by default. The adjacent text conveys its meaning.

Browse the [606 exported components](https://github.com/gridatek/semantic-icons/blob/main/libs/lineicons/src/index.ts) to find another icon.

The heart has a fill on the inner SVG path. To give it the same color as the label, add a global CSS rule for `svg[siHeartIcon] path` with `fill: currentColor`.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Lineicons](https://lineicons.com/icons) for the original artwork and its terms.
