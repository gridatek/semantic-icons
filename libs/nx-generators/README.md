# nx-generators

Nx generators that turn the SVG files of upstream icon packages into the `@semantic-icons/*` Angular libraries.

Each generator is run with `nx generate @semantic-icons/nx-generators:<name>` (for example `heroicons`). The nightly `Generate icons` workflow runs all of them.

## How the generators work

Every icon set except `simple-icons` uses the shared `generateIconSet` function in [`src/utils/icon-set/generate-icon-set.ts`](src/utils/icon-set/generate-icon-set.ts) and the shared component template next to it. A generator only describes its icon set:

```ts
await generateIconSet(tree, {
  libraryPath: 'libs/tabler-icons',
  variants: [
    { source: 'node_modules/@tabler/icons/icons/filled', destination: 'filled' },
    { source: 'node_modules/@tabler/icons/icons/outline', destination: 'outline' },
  ],
  hostAttributes: { start: { role: 'img' } },
  description: { upstreamPackage: '@tabler/icons', label: 'tabler-icons' },
});
```

For each variant, `generateIconSet`:

1. Empties `<libraryPath>/<destination>/src/icons`, so icons removed upstream are removed here too.
2. Writes one standalone component per `.svg` file in `source` (sub-folders too if `recursive: true`).
3. Writes `<libraryPath>/<destination>/src/index.ts`, exporting every component.

Other options: `suffix` (the word after the icon name, `Icon` by default), `filter`, `defaultAttributes`, and `onIconGenerated` for extra output such as the showcase's `heroicons.json`. See the `IconSetConfig` type for details.

To add an icon set:

1. Install the upstream package as a dev dependency.
2. Create the Angular library under `libs/`, with one secondary entry point per variant.
3. Add a generator here (`nx g @nx/plugin:generator`), using `generateIconSet` as above.
4. Add a step for it to `.github/workflows/generate-icons.yml`.

## Building

Run `nx build nx-generators` to build the library.

## Running unit tests

Run `nx test nx-generators` to execute the unit tests via [Jest](https://jestjs.io).
