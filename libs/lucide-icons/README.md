# @semantic-icons/lucide-icons

[Lucide](https://lucide.dev/icons) for Angular. Use Lucide's stroke icons for controls, navigation and labels.

Generated from [lucide-static v1.94.0](https://www.npmjs.com/package/lucide-static/v/1.94.0). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/lucide-icons
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiBirdIcon } from '@semantic-icons/lucide-icons';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiBirdIcon],
  template: `
    <span>
      <svg siBirdIcon width="24" height="24"></svg>
      Birds
    </span>
  `,
})
export class IconExampleComponent {}
```

The SVG is decorative by default. The adjacent text conveys its meaning.

Browse the [2,199 exported components](https://github.com/gridatek/semantic-icons/blob/main/libs/lucide-icons/src/index.ts) to find another icon.

The bird inherits the text color through `currentColor`. For a heavier stroke, add `stroke-width="2.5"` to the SVG.

## Upgrading Lucide

For the horizontal link, change `SiLink2Icon` to `SiLinkHorizontalIcon` and `siLink2Icon` to `siLinkHorizontalIcon`. `SiGridLinesIcon` now comes from `@semantic-icons/lucide-icons` and keeps its `siGridLinesIcon` selector.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Lucide](https://lucide.dev/icons) for the original artwork and its terms.
