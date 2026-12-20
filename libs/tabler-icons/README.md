# @semantic-icons/tabler-icons

[Tabler Icons](https://tabler.io/icons) for Angular. Tabler provides outline and filled icons through two entry points. The outline set has more designs.

Generated from [@tabler/icons v3.60.0](https://www.npmjs.com/package/@tabler/icons/v/3.60.0). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/tabler-icons
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiHeartIcon } from '@semantic-icons/tabler-icons/outline';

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

## Import paths

| Set                                                                                                    | Import from                            | Example       | Exports |
| ------------------------------------------------------------------------------------------------------ | -------------------------------------- | ------------- | ------: |
| [Outline](https://github.com/gridatek/semantic-icons/blob/main/libs/tabler-icons/outline/src/index.ts) | `@semantic-icons/tabler-icons/outline` | `SiHeartIcon` |   5,701 |
| [Filled](https://github.com/gridatek/semantic-icons/blob/main/libs/tabler-icons/filled/src/index.ts)   | `@semantic-icons/tabler-icons/filled`  | `SiHeartIcon` |   1,376 |

Switch the heart to `/filled` by changing its import path. Keep `siHeartIcon` in the template.

## Upgrading the filled set

The spelling of the confused face changed. Replace `SiMoodConfuzedIcon` with `SiMoodConfusedIcon` and `siMoodConfuzedIcon` with `siMoodConfusedIcon`.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Tabler Icons](https://tabler.io/icons) for the original artwork and its terms.
