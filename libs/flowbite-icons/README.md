# @semantic-icons/flowbite-icons

[Flowbite Icons](https://flowbite.com/icons) for Angular. Flowbite provides outline and solid icons. You can use the components without adding Flowbite or Tailwind CSS to your app.

Generated from [flowbite-icons v1.5.0](https://www.npmjs.com/package/flowbite-icons/v/1.5.0). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/flowbite-icons
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiHeartIcon } from '@semantic-icons/flowbite-icons/outline';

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

| Set                                                                                                      | Import from                              | Example       | Exports |
| -------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ------------- | ------: |
| [Outline](https://github.com/gridatek/semantic-icons/blob/main/libs/flowbite-icons/outline/src/index.ts) | `@semantic-icons/flowbite-icons/outline` | `SiHeartIcon` |     411 |
| [Solid](https://github.com/gridatek/semantic-icons/blob/main/libs/flowbite-icons/solid/src/index.ts)     | `@semantic-icons/flowbite-icons/solid`   | `SiHeartIcon` |     340 |

For a filled heart, change the import path from `/outline` to `/solid`. The selector stays `siHeartIcon`. Some icons appear in only one style.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Flowbite Icons](https://flowbite.com/icons) for the original artwork and its terms.
