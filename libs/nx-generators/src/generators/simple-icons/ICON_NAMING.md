# Simple Icons brand names

[brand-names.json](brand-names.json) maps each upstream slug to the name used in the public Angular API. The class adds `Si` and `Icon`, while the SVG attribute starts with lowercase `si`. Changes to an upstream display title leave both names intact.

| Slug                | Reviewed name      | Angular class            | SVG attribute            |
| ------------------- | ------------------ | ------------------------ | ------------------------ |
| `github`            | `GitHub`           | `SiGitHubIcon`           | `siGitHubIcon`           |
| `nodedotjs`         | `NodeJs`           | `SiNodeJsIcon`           | `siNodeJsIcon`           |
| `cplusplus`         | `CPlusPlus`        | `SiCPlusPlusIcon`        | `siCPlusPlusIcon`        |
| `backstage`         | `Backstage`        | `SiBackstageIcon`        | `siBackstageIcon`        |
| `backstage_casting` | `BackstageCasting` | `SiBackstageCastingIcon` | `siBackstageCastingIcon` |

## Review an upstream update

After installing the new `simple-icons` dependency, run a preview from the repository root.

```sh
npx nx build nx-generators
npx nx generate @semantic-icons/nx-generators:simple-icons --dry-run --strict
```

The generator checks the slugs in both the upstream metadata and the SVG filenames. It reports missing or invalid mappings together before writing any files, even without `--strict`.

1. Add every missing slug to the JSON file in alphabetical order. Copy the slug exactly. The generator never edits this file.
2. Start the name with an uppercase ASCII letter or digit and use only ASCII letters and digits. Preserve internal capitals such as `GitHub`. Spell out punctuation when it helps identify the brand, as in `CPlusPlus`.
3. Give brands with identical titles distinct names. Names must remain unique when compared in lowercase.
4. Review warnings for slugs missing from the new metadata. Check for an upstream rename before dropping a mapping. Reuse the public name for the new slug when it represents the same brand.

## Verify the result

Rebuild after editing the map so the compiled generator receives the updated JSON. Use strict mode to stop on the first SVG processing error.

```sh
npx nx build nx-generators
npx nx generate @semantic-icons/nx-generators:simple-icons --strict
npx nx test nx-generators
npx nx build simple-icons
```

Review the [export list](../../../../simple-icons/src/index.ts) and [generation report](../../../../../apps/showcase/public/simple-icons-generation-report.json). Check the upstream version and confirm that `stats.failed` is zero.

Changing an existing name breaks imports and templates. Document both changes in the [consumer migration guide](../../../../simple-icons/README.md#migrating-to-brand-names).
