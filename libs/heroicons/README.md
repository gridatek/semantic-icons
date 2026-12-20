# @semantic-icons/heroicons

[Heroicons](https://heroicons.com) for Angular. Choose the design size and style in the import path. The SVG width and height control the rendered size.

Generated from [heroicons v2.2.0](https://www.npmjs.com/package/heroicons/v/2.2.0). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/heroicons
```

## Usage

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

The SVG is decorative by default. The adjacent text conveys its meaning.

## Import paths

| Set                                                                                                          | Import from                            | Example        | Exports |
| ------------------------------------------------------------------------------------------------------------ | -------------------------------------- | -------------- | ------: |
| [24 px outline](https://github.com/gridatek/semantic-icons/blob/main/libs/heroicons/24/outline/src/index.ts) | `@semantic-icons/heroicons/24/outline` | `SiBeakerIcon` |     324 |
| [24 px solid](https://github.com/gridatek/semantic-icons/blob/main/libs/heroicons/24/solid/src/index.ts)     | `@semantic-icons/heroicons/24/solid`   | `SiBeakerIcon` |     324 |
| [20 px solid](https://github.com/gridatek/semantic-icons/blob/main/libs/heroicons/20/solid/src/index.ts)     | `@semantic-icons/heroicons/20/solid`   | `SiBeakerIcon` |     324 |
| [16 px solid](https://github.com/gridatek/semantic-icons/blob/main/libs/heroicons/16/solid/src/index.ts)     | `@semantic-icons/heroicons/16/solid`   | `SiBeakerIcon` |     316 |

For the beaker, you can switch between all four designs by changing the import path. Use the 16 px design for compact controls and the 24 px outline for larger labels.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Heroicons](https://heroicons.com) for the original artwork and its terms.
