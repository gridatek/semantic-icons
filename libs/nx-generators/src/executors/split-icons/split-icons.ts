import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'fs';
import { join, posix } from 'path';
import * as ts from 'typescript';

interface PackageJson {
  exports: Record<string, { types?: string; default: string }>;
}

/**
 * Splits a built package: a file per icon, instead of one file per entry
 * point.
 *
 * ng-packagr writes all of an entry point's icons in one file. Only an
 * optimized build drops the unused ones from it: a development or an
 * unoptimized build keeps thousands. In files of their own, any bundler
 * leaves them out (`sideEffects: false`), and an app can import an icon alone:
 * `@semantic-icons/simple-icons/git-hub-icon`.
 *
 * @param source The library's folder: its files give the icons' names.
 * @param output The built package.
 * @returns How many icons were split; 0 when they already were.
 */
export function splitIcons(source: string, output: string): number {
  const manifestPath = join(output, 'package.json');
  const manifest: PackageJson = JSON.parse(readFileSync(manifestPath, 'utf8'));
  let count = 0;

  for (const [subpath, target] of Object.entries(manifest.exports)) {
    const icons = join(source, subpath, 'src/icons');
    if (!existsSync(icons)) continue;
    count += splitEntryPoint(output, subpath, target, fileNames(icons));
  }
  if (!count) return 0;

  // `*` matches slashes too: the icons of every entry point.
  manifest.exports['./*-icon'] = {
    types: './icons/*-icon.d.ts',
    default: './icons/*-icon.mjs',
  };
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  return count;
}

/** The file each icon's class is in, without its extension. */
function fileNames(directory: string): Map<string, string> {
  const names = new Map<string, string>();
  for (const file of readdirSync(directory)) {
    const code = readFileSync(join(directory, file), 'utf8');
    const icon = /^export class (\w+)/m.exec(code)?.[1];
    if (icon) names.set(icon, file.replace(/\.ts$/, ''));
  }
  return names;
}

function splitEntryPoint(
  output: string,
  subpath: string,
  target: { types?: string; default: string },
  files: Map<string, string>,
): number {
  const bundlePath = join(output, target.default);
  const { imports, icons } = readBundle(bundlePath);
  if (!icons.size) return 0;

  const directory = posix.join('icons', subpath);
  mkdirSync(join(output, directory), { recursive: true });
  const from = (folder: string, path: string) => {
    const relative = posix.relative(folder, posix.normalize(path));
    return relative.startsWith('.') ? relative : `./${relative}`;
  };
  const types = target.types?.replace(/\.d\.ts$/, '.js');
  const entry: string[] = [];

  for (const [icon, code] of icons) {
    const file = files.get(icon);
    if (!file) throw new Error(`${icon} of ${bundlePath} has no source file`);
    const path = posix.join(directory, file);

    writeFileSync(
      join(output, `${path}.mjs`),
      `${imports}\n${code}\nexport { ${icon} };\n`,
    );
    if (types) {
      writeFileSync(
        join(output, `${path}.d.ts`),
        `export { ${icon} } from '${from(directory, types)}';\n`,
      );
    }
    const folder = posix.dirname(posix.normalize(target.default));
    entry.push(`export { ${icon} } from '${from(folder, `${path}.mjs`)}';\n`);
  }

  writeFileSync(bundlePath, entry.join(''));
  // It maps the file that was one.
  rmSync(`${bundlePath}.map`, { force: true });
  return icons.size;
}

/** What a bundle imports, and the code of each of its icons. */
function readBundle(path: string) {
  const code = readFileSync(path, 'utf8');
  const file = ts.createSourceFile(path, code, ts.ScriptTarget.Latest);
  const imports: string[] = [];
  const icons = new Map<string, string>();

  for (const statement of file.statements) {
    const text = statement.getText(file);
    if (ts.isImportDeclaration(statement)) {
      imports.push(text);
      continue;
    }
    if (ts.isExportDeclaration(statement)) continue;

    const icon = declaredClass(statement);
    if (icon) {
      icons.set(icon, text);
      continue;
    }
    const described = describedClass(statement, file);
    if (described && icons.has(described)) {
      icons.set(described, `${icons.get(described)}\n${text}`);
      continue;
    }
    throw new Error(`Unexpected code in ${path}: ${text.slice(0, 80)}`);
  }
  return { imports: imports.join('\n'), icons };
}

/** `class SiXIcon {…}` or `var SiXIcon = class SiXIcon {…}`. */
function declaredClass(statement: ts.Statement): string | undefined {
  if (ts.isClassDeclaration(statement)) return statement.name?.text;
  if (!ts.isVariableStatement(statement)) return undefined;
  const [declaration, ...others] = statement.declarationList.declarations;
  return !others.length &&
    declaration.initializer &&
    ts.isClassExpression(declaration.initializer) &&
    ts.isIdentifier(declaration.name)
    ? declaration.name.text
    : undefined;
}

/** The class of `i0.ɵɵngDeclareClassMetadata({ type: SiXIcon, … })`. */
function describedClass(
  statement: ts.Statement,
  file: ts.SourceFile,
): string | undefined {
  if (
    !ts.isExpressionStatement(statement) ||
    !ts.isCallExpression(statement.expression) ||
    !statement.expression.expression
      .getText(file)
      .endsWith('ɵɵngDeclareClassMetadata')
  ) {
    return undefined;
  }
  const [metadata] = statement.expression.arguments;
  if (!metadata || !ts.isObjectLiteralExpression(metadata)) return undefined;
  const type = metadata.properties.find(
    (property) => property.name?.getText(file) === 'type',
  );
  return type && ts.isPropertyAssignment(type)
    ? type.initializer.getText(file)
    : undefined;
}
