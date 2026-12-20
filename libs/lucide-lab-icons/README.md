# @semantic-icons/lucide-lab-icons

[Lucide Lab](https://www.npmjs.com/package/@lucide/lab) for Angular. Lucide Lab provides additional icons from `@lucide/lab`. Install this package separately from the main Lucide set.

Generated from [@lucide/lab v0.24.0](https://www.npmjs.com/package/@lucide/lab/v/0.24.0). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/lucide-lab-icons
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiCactusIcon } from '@semantic-icons/lucide-lab-icons';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiCactusIcon],
  template: `
    <span>
      <svg siCactusIcon width="24" height="24"></svg>
      Plants
    </span>
  `,
})
export class IconExampleComponent {}
```

The SVG is decorative by default. The adjacent text conveys its meaning.

Browse the [362 exported components](https://github.com/gridatek/semantic-icons/blob/main/libs/lucide-lab-icons/src/index.ts) to find another icon.

The cactus uses `currentColor` for its stroke. Set `stroke-width="1.5"` for a lighter line.

## Moving an import to Lucide

Some icons have moved to the main [Lucide package](https://www.npmjs.com/package/@semantic-icons/lucide-icons). For `SiGridLinesIcon`, install `@semantic-icons/lucide-icons` and import the class from there. Keep `siGridLinesIcon` in your template.

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Lucide Lab](https://www.npmjs.com/package/@lucide/lab) for the original artwork and its terms.
