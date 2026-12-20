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
  upstreamPackage: '@tabler/icons',
});
```

Each generator records the installed upstream version in the library's `package.json` description. Set `upstreamPackage` when the npm package name differs from the library folder name.

For each variant, `generateIconSet`:

1. Writes one standalone component per `.svg` file in `source` (sub-folders too if `recursive: true`).
2. Removes obsolete files from `<libraryPath>/<destination>/src/icons`.
3. Writes `<libraryPath>/<destination>/src/index.ts`, exporting every component.

Other options: `suffix` (the word after the icon name, `Icon` by default), `filter`, `defaultAttributes`, and `onIconGenerated` for extra output such as the showcase's `heroicons.json`. See the `IconSetConfig` type for details.

To add an icon set:

1. Install the upstream package as a dev dependency.
2. Create the Angular library under `libs/`, with one secondary entry point per variant.
3. Add a generator here (`nx g @nx/plugin:generator`), using `generateIconSet` as above.
4. Add a step for it to `.github/workflows/generate-icons.yml`.

## Simple Icons

The Simple Icons generator uses a [reviewed list of brand names](src/generators/simple-icons/brand-names.json). When an upstream update adds icons, follow the [naming guide](src/generators/simple-icons/ICON_NAMING.md) to add the missing slugs before regenerating.

## Building

Run `nx build nx-generators` to build the library.

## Running unit tests

Run `nx test nx-generators` to execute the unit tests via [Jest](https://jestjs.io).
