# @semantic-icons/fontawesome

[Font Awesome Free](https://fontawesome.com) for Angular. Choose a canvas and a style. `full` uses the full SVG canvas and `cropped` uses a tighter view box. Each has separate imports for solid, regular and brand icons.

Generated from [@fortawesome/fontawesome-free v7.3.1](https://www.npmjs.com/package/@fortawesome/fontawesome-free/v/7.3.1). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/fontawesome
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiCubeIcon } from '@semantic-icons/fontawesome/full/solid';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiCubeIcon],
  template: `
    <span>
      <svg siCubeIcon width="24" height="24"></svg>
      Products
    </span>
  `,
})
export class IconExampleComponent {}
```

The SVG is decorative by default. The adjacent text conveys its meaning.

## Import paths

| Set                                                                                                                   | Import from                                   | Example          | Exports |
| --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ---------------- | ------: |
| [Full solid](https://github.com/gridatek/semantic-icons/blob/main/libs/fontawesome/full/solid/src/index.ts)           | `@semantic-icons/fontawesome/full/solid`      | `SiCubeIcon`     |   2,001 |
| [Full regular](https://github.com/gridatek/semantic-icons/blob/main/libs/fontawesome/full/regular/src/index.ts)       | `@semantic-icons/fontawesome/full/regular`    | `SiCalendarIcon` |     273 |
| [Full brands](https://github.com/gridatek/semantic-icons/blob/main/libs/fontawesome/full/brands/src/index.ts)         | `@semantic-icons/fontawesome/full/brands`     | `SiGithubIcon`   |     609 |
| [Cropped solid](https://github.com/gridatek/semantic-icons/blob/main/libs/fontawesome/cropped/solid/src/index.ts)     | `@semantic-icons/fontawesome/cropped/solid`   | `SiCubeIcon`     |   2,001 |
| [Cropped regular](https://github.com/gridatek/semantic-icons/blob/main/libs/fontawesome/cropped/regular/src/index.ts) | `@semantic-icons/fontawesome/cropped/regular` | `SiCalendarIcon` |     273 |
| [Cropped brands](https://github.com/gridatek/semantic-icons/blob/main/libs/fontawesome/cropped/brands/src/index.ts)   | `@semantic-icons/fontawesome/cropped/brands`  | `SiGithubIcon`   |     609 |

Import the component from the desired style. For example, the GitHub logo is `SiGithubIcon` in `/full/brands`. The capitalization differs from `SiGitHubIcon` in the separate Simple Icons package.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Font Awesome Free](https://fontawesome.com) for the original artwork and its terms.
