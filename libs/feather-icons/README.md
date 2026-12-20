# @semantic-icons/feather-icons

[Feather](https://www.npmjs.com/package/feather-icons) for Angular. Feather icons use strokes that follow the surrounding text color.

Generated from [feather-icons v4.29.2](https://www.npmjs.com/package/feather-icons/v/4.29.2). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/feather-icons
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiMapPinIcon } from '@semantic-icons/feather-icons';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiMapPinIcon],
  template: `
    <span>
      <svg siMapPinIcon width="24" height="24"></svg>
      Location
    </span>
  `,
})
export class IconExampleComponent {}
```

The SVG is decorative by default. The adjacent text conveys its meaning.

Browse the [287 exported components](https://github.com/gridatek/semantic-icons/blob/main/libs/feather-icons/src/index.ts) to find another icon.

Set `stroke-width="1.5"` on the map pin for a finer line. The default is `2`. Change the CSS `color` to tint the stroke.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Feather](https://www.npmjs.com/package/feather-icons) for the original artwork and its terms.
