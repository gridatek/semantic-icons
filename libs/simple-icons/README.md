# @semantic-icons/simple-icons

[Simple Icons](https://simpleicons.org) for Angular. Use brand logos with their upstream colors. Component names preserve brand capitalization, including `GitHub` and `YouTube`.

Generated from [simple-icons v16.41.0](https://www.npmjs.com/package/simple-icons/v/16.41.0). The declared peer dependency is `@angular/core >=17.1.0`.

## Install

```sh
npm install @semantic-icons/simple-icons
```

## Usage

```ts
import { Component } from '@angular/core';

import { SiGitHubIcon } from '@semantic-icons/simple-icons';

@Component({
  selector: 'app-icon-example',
  standalone: true,
  imports: [SiGitHubIcon],
  template: `
    <span>
      <svg siGitHubIcon width="24" height="24"></svg>
      GitHub
    </span>
  `,
})
export class IconExampleComponent {}
```

To keep the development server light, import the logo alone. The path ends with the name of its file:

```ts
import { SiGitHubIcon } from '@semantic-icons/simple-icons/git-hub-icon';
```

The SVG is decorative by default. The adjacent text conveys its meaning.

Browse the [3,478 exported components](https://github.com/gridatek/semantic-icons/blob/main/libs/simple-icons/src/index.ts) to find another icon.

The GitHub icon uses the brand color by default. Set `fill="currentColor"` to match the surrounding text. For a meaningful standalone logo, use `[ariaHidden]="false"` and set `ariaLabel="GitHub"`.

## Migrating to brand names

Update the TypeScript import, the component's `imports` array and the SVG attribute together. Look up the upstream slug in the [brand name list](https://github.com/gridatek/semantic-icons/blob/main/libs/nx-generators/src/generators/simple-icons/brand-names.json). For example, `github` maps to `GitHub`, which gives `SiGitHubIcon` and `siGitHubIcon`.

| Previous class    | Current class     | Current SVG attribute |
| ----------------- | ----------------- | --------------------- |
| `SiGithubIcon`    | `SiGitHubIcon`    | `siGitHubIcon`        |
| `SiYoutubeIcon`   | `SiYouTubeIcon`   | `siYouTubeIcon`       |
| `SiNodeDotJsIcon` | `SiNodeJsIcon`    | `siNodeJsIcon`        |
| `SiCplusplusIcon` | `SiCPlusPlusIcon` | `siCPlusPlusIcon`     |

## License

The Angular components use the [MIT license](https://github.com/gridatek/semantic-icons/blob/main/LICENSE). See [Simple Icons](https://simpleicons.org) for the original artwork and its terms.
