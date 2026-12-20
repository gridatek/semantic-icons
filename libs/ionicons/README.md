# @semantic-icons/ionicons

[Ionicons](https://www.npmjs.com/package/ionicons) for Angular. Ionicons includes filled, outline and sharp designs in a single entry point.

Generated from [ionicons v8.1.1](https://www.npmjs.com/package/ionicons/v/8.1.1). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/ionicons
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiHeartOutlineIcon } from '@semantic-icons/ionicons';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiHeartOutlineIcon],
  template: `
    <span>
      <svg siHeartOutlineIcon width="24" height="24"></svg>
      Favorites
    </span>
  `,
})
export class IconExampleComponent {}
```

The SVG is decorative by default. The adjacent text conveys its meaning.

Browse the [1,357 exported components](https://github.com/gridatek/semantic-icons/blob/main/libs/ionicons/src/index.ts) to find another icon.

Choose the style by component name. The heart comes in three forms, `SiHeartIcon`, `SiHeartOutlineIcon` and `SiHeartSharpIcon`. Use `siHeartIcon`, `siHeartOutlineIcon` or `siHeartSharpIcon` on the SVG.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Ionicons](https://www.npmjs.com/package/ionicons) for the original artwork and its terms.
