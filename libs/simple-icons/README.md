# @semantic-icons/simple-icons

`@semantic-icons/simple-icons` helps developers to use [Simple icons](https://simpleicons.org/) inside [Angular](https://angular.dev) projects.

## Supported versions

| @semantic-icons/simple-icons | Angular   | Simple Icons |
| ---------------------------- | --------- | ------------ |
| 0.x.x                        | >= 17.1.0 | 16.41.0      |

## Usage

First, install `@semantic-icons/simple-icons` from npm:

```sh
npm install @semantic-icons/simple-icons
```

Now each icon can be imported individually as an Angular component:

```js
import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

import { SiGitHubIcon } from '@semantic-icons/simple-icons';

@Component({
  selector: 'app-home-page',
  imports: [SiGitHubIcon],
  template: `
    <svg class="size-36" siGitHubIcon></svg>
  `,
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class HomePage {}
```

## Migrating to brand names

Component names and SVG selectors are case-sensitive. Update both the import and the template when upgrading. The [brand name list](https://github.com/gridatek/semantic-icons/blob/main/libs/nx-generators/src/generators/simple-icons/brand-names.json) maps each Simple Icons slug to the name between `Si` and `Icon` in the class, or `si` and `Icon` in the selector.

| Previous import   | New import        | New selector      |
| ----------------- | ----------------- | ----------------- |
| `SiGithubIcon`    | `SiGitHubIcon`    | `siGitHubIcon`    |
| `SiYoutubeIcon`   | `SiYouTubeIcon`   | `siYouTubeIcon`   |
| `SiNodeDotJsIcon` | `SiNodeJsIcon`    | `siNodeJsIcon`    |
| `SiCplusplusIcon` | `SiCPlusPlusIcon` | `siCPlusPlusIcon` |

## License

MIT © 2024-2026 Khalil LAGRIDA
