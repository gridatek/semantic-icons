# @semantic-icons/circle-flags

[Circle Flags](https://hatscripts.github.io/circle-flags) for Angular. Use circular flags for countries, languages and other symbols. Choose the import path by what the code represents.

Generated from [circle-flags v2.8.3](https://www.npmjs.com/package/circle-flags/v/2.8.3). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/circle-flags
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiFrFlagIcon } from '@semantic-icons/circle-flags';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiFrFlagIcon],
  template: `
    <span>
      <svg siFrFlagIcon width="24" height="24"></svg>
      France
    </span>
  `,
})
export class IconExampleComponent {}
```

The SVG is decorative by default. The adjacent text conveys its meaning.

## Import paths

| Set                                                                                                          | Import from                             | Example           | Exports |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------- | ----------------- | ------: |
| [Countries and regions](https://github.com/gridatek/semantic-icons/blob/main/libs/circle-flags/src/index.ts) | `@semantic-icons/circle-flags`          | `SiFrFlagIcon`    |     430 |
| [Languages](https://github.com/gridatek/semantic-icons/blob/main/libs/circle-flags/language/src/index.ts)    | `@semantic-icons/circle-flags/language` | `SiEnFlagIcon`    |     201 |
| [Other flags](https://github.com/gridatek/semantic-icons/blob/main/libs/circle-flags/other/src/index.ts)     | `@semantic-icons/circle-flags/other`    | `SiEarthFlagIcon` |      14 |

The same code can mean different things. For example, `fr` represents France in the main package and French in `/language`. Keep a visible label next to the flag.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Circle Flags](https://hatscripts.github.io/circle-flags) for the original artwork and its terms.
