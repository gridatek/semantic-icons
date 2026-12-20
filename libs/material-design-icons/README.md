# @semantic-icons/material-design-icons

[Material Design Icons](https://www.npmjs.com/package/@material-design-icons/svg) for Angular. Choose one of five Material Design styles. Each style has its own entry point, so you can use the SVGs without loading a font.

Generated from [@material-design-icons/svg v0.14.15](https://www.npmjs.com/package/@material-design-icons/svg/v/0.14.15). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/material-design-icons
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiHomeIcon } from '@semantic-icons/material-design-icons/filled';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiHomeIcon],
  template: `
    <span>
      <svg siHomeIcon width="24" height="24"></svg>
      Home
    </span>
  `,
})
export class IconExampleComponent {}
```

The SVG is decorative by default. The adjacent text conveys its meaning.

## Import paths

| Set                                                                                                               | Import from                                      | Example      | Exports |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ------------ | ------: |
| [Filled](https://github.com/gridatek/semantic-icons/blob/main/libs/material-design-icons/filled/src/index.ts)     | `@semantic-icons/material-design-icons/filled`   | `SiHomeIcon` |   2,122 |
| [Outlined](https://github.com/gridatek/semantic-icons/blob/main/libs/material-design-icons/outlined/src/index.ts) | `@semantic-icons/material-design-icons/outlined` | `SiHomeIcon` |   2,122 |
| [Round](https://github.com/gridatek/semantic-icons/blob/main/libs/material-design-icons/round/src/index.ts)       | `@semantic-icons/material-design-icons/round`    | `SiHomeIcon` |   2,122 |
| [Sharp](https://github.com/gridatek/semantic-icons/blob/main/libs/material-design-icons/sharp/src/index.ts)       | `@semantic-icons/material-design-icons/sharp`    | `SiHomeIcon` |   2,122 |
| [Two-tone](https://github.com/gridatek/semantic-icons/blob/main/libs/material-design-icons/two-tone/src/index.ts) | `@semantic-icons/material-design-icons/two-tone` | `SiHomeIcon` |   2,122 |

To change the home icon from filled to outlined, replace `/filled` with `/outlined` in the import. Each style uses `SiHomeIcon` and `siHomeIcon`.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Material Design Icons](https://www.npmjs.com/package/@material-design-icons/svg) for the original artwork and its terms.
