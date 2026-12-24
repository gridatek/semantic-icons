# Semantic Icons

Use icons from 15 libraries as standalone Angular components. Install the set you need, import a component and add its selector to an `<svg>` element. The SVG paths are part of the component, so there is no sprite or icon font to load.

## Quick start

The icon packages declare `@angular/core >=17.1.0` as a peer dependency. This example uses the outline heart from Tabler.

```sh
npm install @semantic-icons/tabler-icons
```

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

`SiHeartIcon` is the TypeScript class. `siHeartIcon` is the SVG attribute. To use the filled heart instead, change the import path to `@semantic-icons/tabler-icons/filled`. Both designs have the same selector, so choose one per Angular component.

### Import an icon alone

Each icon is in a file of its own, so a build only takes the ones you import. An icon also has an import path, the name of its file after the package's:

```ts
import { SiGitHubIcon } from '@semantic-icons/simple-icons/git-hub-icon';
import { SiHeartIcon } from '@semantic-icons/tabler-icons/outline/heart-icon';
```

Use it for a few icons of a large set. Angular's development server prepares every package an app imports as a whole: with this path, it prepares the icon only.

## Icon libraries

Follow a package link for installation, import paths and examples. The version column identifies the source used to generate the icons. Export counts include each size and style separately.

| Package                                                                       | Source version                                                                                              | Exports |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------: |
| [@semantic-icons/bootstrap-icons](libs/bootstrap-icons/README.md)             | [bootstrap-icons v1.13.2](https://www.npmjs.com/package/bootstrap-icons/v/1.13.2)                           |   2,078 |
| [@semantic-icons/circle-flags](libs/circle-flags/README.md)                   | [circle-flags v2.8.3](https://www.npmjs.com/package/circle-flags/v/2.8.3)                                   |     645 |
| [@semantic-icons/feather-icons](libs/feather-icons/README.md)                 | [feather-icons v4.29.2](https://www.npmjs.com/package/feather-icons/v/4.29.2)                               |     287 |
| [@semantic-icons/flag-icons](libs/flag-icons/README.md)                       | [flag-icons v7.9.0](https://www.npmjs.com/package/flag-icons/v/7.9.0)                                       |     556 |
| [@semantic-icons/flowbite-icons](libs/flowbite-icons/README.md)               | [flowbite-icons v1.5.0](https://www.npmjs.com/package/flowbite-icons/v/1.5.0)                               |     751 |
| [@semantic-icons/fontawesome](libs/fontawesome/README.md)                     | [@fortawesome/fontawesome-free v7.3.1](https://www.npmjs.com/package/@fortawesome/fontawesome-free/v/7.3.1) |   5,766 |
| [@semantic-icons/heroicons](libs/heroicons/README.md)                         | [heroicons v2.2.0](https://www.npmjs.com/package/heroicons/v/2.2.0)                                         |   1,288 |
| [@semantic-icons/ionicons](libs/ionicons/README.md)                           | [ionicons v8.1.1](https://www.npmjs.com/package/ionicons/v/8.1.1)                                           |   1,357 |
| [@semantic-icons/lineicons](libs/lineicons/README.md)                         | [lineicons v1.3.2](https://www.npmjs.com/package/lineicons/v/1.3.2)                                         |     606 |
| [@semantic-icons/lucide-icons](libs/lucide-icons/README.md)                   | [lucide-static v1.94.0](https://www.npmjs.com/package/lucide-static/v/1.94.0)                               |   2,199 |
| [@semantic-icons/lucide-lab-icons](libs/lucide-lab-icons/README.md)           | [@lucide/lab v0.24.0](https://www.npmjs.com/package/@lucide/lab/v/0.24.0)                                   |     362 |
| [@semantic-icons/material-design-icons](libs/material-design-icons/README.md) | [@material-design-icons/svg v0.14.15](https://www.npmjs.com/package/@material-design-icons/svg/v/0.14.15)   |  10,610 |
| [@semantic-icons/remixicon](libs/remixicon/README.md)                         | [remixicon v4.9.1](https://www.npmjs.com/package/remixicon/v/4.9.1)                                         |   3,229 |
| [@semantic-icons/simple-icons](libs/simple-icons/README.md)                   | [simple-icons v16.41.0](https://www.npmjs.com/package/simple-icons/v/16.41.0)                               |   3,478 |
| [@semantic-icons/tabler-icons](libs/tabler-icons/README.md)                   | [@tabler/icons v3.60.0](https://www.npmjs.com/package/@tabler/icons/v/3.60.0)                               |   7,077 |

## Sizing, color and accessibility

- Set `width` and `height` on the SVG. Match the aspect ratio for rectangular flags.
- For icons that use `currentColor`, set the CSS `color` on the SVG or a parent. Flags and brand logos can carry their own colors.
- Icons default to `aria-hidden="true"`. Keep visible text next to decorative icons. For an icon-only button, put the accessible name on the button.

```html
<button type="button" aria-label="Add to favorites">
  <svg siHeartIcon width="24" height="24"></svg>
</button>
```

## Upgrading existing apps

| Package                                                                  | Change to check                                                                              |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| [Simple Icons](libs/simple-icons/README.md#migrating-to-brand-names)     | Update class names and SVG attributes together, including `SiGitHubIcon` and `siGitHubIcon`. |
| [Lucide](libs/lucide-icons/README.md#upgrading-lucide)                   | Check renamed icons such as `SiLink2Icon`, now `SiLinkHorizontalIcon`.                       |
| [Lucide Lab](libs/lucide-lab-icons/README.md#moving-an-import-to-lucide) | Import `SiGridLinesIcon` from the main Lucide package.                                       |
| [Tabler](libs/tabler-icons/README.md#upgrading-the-filled-set)           | In the filled set, use `SiMoodConfusedIcon` in place of `SiMoodConfuzedIcon`.                |

## Development

See the [workspace and release guide](docs/useful-commands.md) for local checks and publishing. The [generator guide](libs/nx-generators/README.md) explains how SVGs become Angular components and how to add a library.

## License

The Angular components use the [MIT license](LICENSE). Each upstream project documents its own artwork and usage terms.
