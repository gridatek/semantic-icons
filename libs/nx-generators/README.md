# @semantic-icons/nx-generators

This package builds the standalone Angular components in the [Semantic Icons workspace](https://github.com/gridatek/semantic-icons). Each generator reads SVGs from an installed npm package and writes components, exports and the source version into the target library.

## Preview a change

From the repository root, install the locked dependencies and build the generators. Use the library folder name as the generator name.

```sh
npm ci
npx nx build nx-generators
npx nx generate @semantic-icons/nx-generators:tabler-icons --dry-run
```

Remove `--dry-run` to write the files. Inspect the changes before committing, especially deletions in `src/icons`. The [Generate icons workflow](https://github.com/gridatek/semantic-icons/actions/workflows/generate-icons.yml) runs every registered icon set daily and on demand.

## How generation works

Fourteen libraries use [generateIconSet](https://github.com/gridatek/semantic-icons/blob/main/libs/nx-generators/src/utils/icon-set/generate-icon-set.ts). Each variant maps an SVG directory to an Angular entry point. For example, Tabler has two styles.

```ts
await generateIconSet(tree, {
  libraryPath: 'libs/tabler-icons',
  upstreamPackage: '@tabler/icons',
  variants: [
    { source: 'node_modules/@tabler/icons/icons/filled', destination: 'filled' },
    { source: 'node_modules/@tabler/icons/icons/outline', destination: 'outline' },
  ],
  hostAttributes: { start: { role: 'img' } },
});
```

- Omit `destination` for the main entry point. Use `recursive: true` to include SVGs in nested folders.
- Each variant writes components under `src/icons`, removes obsolete files there and rebuilds `src/index.ts`. Keep hand-written files outside those directories.
- Set `suffix` for names such as `SiFrFlagIcon`. Use `filter` to skip files, `defaultAttributes` for missing SVG attributes and `hostAttributes` for static attributes on the host SVG.
- Use `onIconGenerated` for additional output. Heroicons uses it to collect metadata for the showcase.
- The library folder supplies the description label and the default npm package name. Set `upstreamPackage` when the dependency name differs. For example, the Lucide Lab generator reads the version from `node_modules/@lucide/lab/package.json` and writes `Icons generated based on lucide-lab-icons v<version>`.

## How a library is built

`nx build <library>` runs three steps. `build-lib` packages the library with ng-packagr, which writes the icons of an entry point in one file. `split-icons` gives each icon a file of its own in `icons/`, makes the entry points export from them and adds the `./*-icon` path to the package's `exports`. `build` copies the license.

## Simple Icons

The dedicated Simple Icons generator reads a [reviewed slug map](https://github.com/gridatek/semantic-icons/blob/main/libs/nx-generators/src/generators/simple-icons/brand-names.json) to preserve brand capitalization. Missing mappings stop generation before files change. Follow the [naming guide](https://github.com/gridatek/semantic-icons/blob/main/libs/nx-generators/src/generators/simple-icons/ICON_NAMING.md) to review new slugs and check the generation report.

## Add a library

1. Add the source package as a development dependency. Create a publishable Angular library under `libs/` with the import path `@semantic-icons/<name>`.
2. Create any secondary entry points for styles or sizes. Match their paths to the variant destinations.
3. Add a generator under `src/generators` and register its factory and schema in [generators.json](https://github.com/gridatek/semantic-icons/blob/main/libs/nx-generators/generators.json).
4. In the library's `project.json`, copy the `build`, `split-icons` and `build-lib` targets of another library.
5. Add the generation command to `.github/workflows/generate-icons.yml`. Document the package and its import paths in the root and library READMEs.
6. Build and test the generators, preview the new generator and check the generated library build.

```sh
npx nx run-many -t lint test build -p nx-generators --parallel=1
```
