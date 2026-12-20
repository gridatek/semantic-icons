# @semantic-icons/bootstrap-icons

[Bootstrap Icons](https://icons.getbootstrap.com) for Angular. Bootstrap Icons work as standalone SVG components without Bootstrap CSS or an icon font.

Generated from [bootstrap-icons v1.13.2](https://www.npmjs.com/package/bootstrap-icons/v/1.13.2). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/bootstrap-icons
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiHeartIcon } from '@semantic-icons/bootstrap-icons';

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

Browse the [2,078 exported components](https://github.com/gridatek/semantic-icons/blob/main/libs/bootstrap-icons/src/index.ts) to find another icon.

For a filled heart, replace `SiHeartIcon` and `siHeartIcon` with `SiHeartFillIcon` and `siHeartFillIcon`. Both use `currentColor`, so the SVG inherits the text color.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Bootstrap Icons](https://icons.getbootstrap.com) for the original artwork and its terms.
