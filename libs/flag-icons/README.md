# @semantic-icons/flag-icons

[Flag Icons](https://flagicons.lipis.dev) for Angular. Choose rectangular or square flags by import path. Both shapes use the same component names.

Generated from [flag-icons v7.9.0](https://www.npmjs.com/package/flag-icons/v/7.9.0). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/flag-icons
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiFrFlagIcon } from '@semantic-icons/flag-icons/rectangle';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiFrFlagIcon],
  template: `
    <span>
      <svg siFrFlagIcon width="32" height="24"></svg>
      France
    </span>
  `,
})
export class IconExampleComponent {}
```

The SVG is decorative by default. The adjacent text conveys its meaning.

## Import paths

| Set                                                                                                            | Import from                            | Example        | Exports |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------- | -------------- | ------: |
| [Rectangle (4:3)](https://github.com/gridatek/semantic-icons/blob/main/libs/flag-icons/rectangle/src/index.ts) | `@semantic-icons/flag-icons/rectangle` | `SiFrFlagIcon` |     278 |
| [Square (1:1)](https://github.com/gridatek/semantic-icons/blob/main/libs/flag-icons/square/src/index.ts)       | `@semantic-icons/flag-icons/square`    | `SiFrFlagIcon` |     278 |

For a square flag, change the import to `/square` and give the SVG equal width and height. Both variants of the French flag use `siFrFlagIcon`, so import just one shape per component.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Flag Icons](https://flagicons.lipis.dev) for the original artwork and its terms.
