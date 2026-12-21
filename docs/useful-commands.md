# Workspace and release guide

Run commands from the repository root. The GitHub Actions workflows use Node.js 22 and npm.

## Set up the workspace

```sh
npm ci
npx nx build nx-generators
npx nx serve showcase
```

Open the URL printed by Nx to inspect the showcase. Stop the development server before running end-to-end tests that start their own server.

## Work on the icon explorer

Both `nx serve showcase` and `nx build showcase` run the catalog task first. It reads the exported Angular components in `libs/` and writes a searchable index and batches of SVG artwork to `apps/showcase/public/catalog/`. Those files are generated locally and ignored by Git.

After regenerating icons while the server is running, rebuild the catalog and refresh the browser. Use the same command after changing the Semantic Components variants listed in `apps/showcase/tools/build-catalog.mjs`.

```sh
npx nx run showcase:catalog
```

To check the explorer, run its unit tests and the browser suite. The browser tests cover Chromium, Firefox and WebKit.

```sh
npx nx run-many -t lint test build -p showcase showcase-e2e --parallel=1
npx playwright install
npx nx e2e showcase-e2e
```

## Update an icon source

1. Find the upstream npm package in the [library table](../README.md#icon-libraries). For example, `lucide-icons` uses `lucide-static` and `lucide-lab-icons` uses `@lucide/lab`.
2. Update the dependency in the root `package.json`, run `npm install` and review both `package.json` and `package-lock.json`.
3. Once the dependency change is on the target branch, run [Generate icons](https://github.com/gridatek/semantic-icons/actions/workflows/generate-icons.yml) on that branch. It also runs daily at 02:00 UTC. The workflow builds the generators, runs all 15 and pushes any changes.
4. Pull the generated commit before checking the release. Review removed exports, renamed selectors, the version in each package description and the counts in the READMEs. The generator updates package descriptions automatically. Update Markdown separately.

### Preview a single library locally

Replace `lucide-icons` with the library folder name. The [generator registry](../libs/nx-generators/generators.json) lists all available names.

```sh
npx nx build nx-generators
npx nx generate @semantic-icons/nx-generators:lucide-icons --dry-run
```

Omit `--dry-run` to write the changes locally. Generation removes obsolete files from the target icon directories. For new Simple Icons slugs, follow the [brand naming guide](../libs/nx-generators/src/generators/simple-icons/ICON_NAMING.md).

## Check a release

```sh
git pull --ff-only
npm ci
npx nx run-many -t lint test build -p nx-generators lucide-icons --parallel=1
```

Replace `lucide-icons` with the projects you changed. To check the entire workspace, install the Playwright browsers and run the targets sequentially to limit peak memory use.

```sh
npx playwright install
npx nx run-many -t lint test build e2e --parallel=1
```

Check the output in `dist/libs/<library>`. Verify the README, package description and entry points against the generated files. For packages with multiple styles, check the exact import path in each example.

## Publish all packages

1. Confirm the intended commit is on `main` and the checks cover that commit. Run [CI](https://github.com/gridatek/semantic-icons/actions/workflows/ci.yml) manually if necessary.
2. Open [Publish](https://github.com/gridatek/semantic-icons/actions/workflows/publish.yml), select **Run workflow** and choose `main`. This publishes all release projects configured in [nx.json](../nx.json), including the generators.
3. The workflow builds the workspace, increments each package's minor version, publishes to npm and pushes the version changes. Verify the npm versions and the resulting commit before starting another release.

Pushing a tag matching `v*.*.*` also triggers Publish. Use one trigger per release. If a run fails after publishing begins, check which packages reached npm before retrying.

## Scaffold a new icon set

Replace `example-icons` with the new library name. Run the secondary entry point command only for sets with separate imports for styles or sizes.

```sh
npx nx generate @nx/angular:library libs/example-icons --publishable --importPath=@semantic-icons/example-icons
npx nx generate @nx/angular:library-secondary-entry-point --library=example-icons --name=outline --skipModule
npx nx generate @nx/plugin:generator libs/nx-generators/src/generators/example-icons/generator
```

Follow the [generator guide](../libs/nx-generators/README.md#add-a-library) to connect the SVG source, register the generator and add it to the workflow.

## Other automation

[Dependabot auto-merge](../.github/workflows/dependabot-auto-merge.yml) runs checks on eligible Dependabot pull requests and requests a rebase merge after they pass. The dependency update schedule and exclusions live in [dependabot.yml](../.github/dependabot.yml).
