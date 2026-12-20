# Simple Icons brand names

Each key in [brand-names.json](brand-names.json) is a Simple Icons slug. Its value determines the public Angular class and selector. Upstream title changes leave these names intact.

| Slug                | Name               | Class                    | SVG attribute            |
| ------------------- | ------------------ | ------------------------ | ------------------------ |
| `github`            | `GitHub`           | `SiGitHubIcon`           | `siGitHubIcon`           |
| `nodedotjs`         | `NodeJs`           | `SiNodeJsIcon`           | `siNodeJsIcon`           |
| `backstage`         | `Backstage`        | `SiBackstageIcon`        | `siBackstageIcon`        |
| `backstage_casting` | `BackstageCasting` | `SiBackstageCastingIcon` | `siBackstageCastingIcon` |

## Updating Simple Icons

1. Run the generator after updating the dependency. It reports all missing slugs and titles together before changing any files.
2. Add each missing slug to `brand-names.json` in alphabetical order. Start the name with an uppercase letter or digit and use only ASCII letters and digits. Preserve internal capitals such as `GitHub` and spell out punctuation when helpful, as in `CPlusPlus`.
3. Give brands with identical titles distinct names. Names must be unique even when compared in lowercase. Review warnings for slugs removed upstream before deleting their mappings.
4. Rebuild and run the generator, then review the changes to the library exports.

```sh
npx nx build nx-generators
npx nx generate @semantic-icons/nx-generators:simple-icons
```

The generator never edits the mapping. Changing an existing value renames both the class and selector, which breaks existing consumers.
