import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'fs';
import { tmpdir } from 'os';
import { dirname, join } from 'path';

import { splitIcons } from './split-icons';

/** As ng-packagr writes an icon in its one file per entry point. */
const compiled = (name: string, path: string) => `var ${name} = class ${name} {
	xmlns = "http://www.w3.org/2000/svg";
	static ɵcmp = i0.ɵɵngDeclareComponent({
		type: ${name},
		template: \`
    <svg:path d="${path}" />
  \`
	});
};
i0.ɵɵngDeclareClassMetadata({
	ngImport: i0,
	type: ${name},
	decorators: [{ type: Component }]
});
`;

const bundle = (icons: Record<string, string>, more = '') =>
  `import * as i0 from "@angular/core";
import { Component, input } from "@angular/core";
${Object.entries(icons)
  .map(([name, path]) => compiled(name, path))
  .join('')}${more}export { ${Object.keys(icons).join(', ')} };

//# sourceMappingURL=semantic-icons-brands.mjs.map`;

describe('splitIcons', () => {
  let root: string;
  let source: string;
  let output: string;

  const write = (path: string, content: string) => {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  };
  const read = (path: string) => readFileSync(join(output, path), 'utf8');
  const exportsOf = () => JSON.parse(read('package.json')).exports;

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'split-icons-'));
    source = join(root, 'libs/brands');
    output = join(root, 'dist/libs/brands');
    write(
      join(source, 'src/icons/git-hub-icon.ts'),
      'export class SiGitHubIcon {}',
    );
    write(join(source, 'src/icons/x-icon.ts'), 'export class SiXIcon {}');
    write(
      join(source, '24/solid/src/icons/x-icon.ts'),
      'export class SiXIcon {}',
    );
    write(
      join(output, 'package.json'),
      JSON.stringify({
        name: '@semantic-icons/brands',
        sideEffects: false,
        exports: {
          './package.json': { default: './package.json' },
          '.': {
            types: './types/semantic-icons-brands.d.ts',
            default: './fesm2022/semantic-icons-brands.mjs',
          },
          './24/solid': {
            types: './types/semantic-icons-brands-24-solid.d.ts',
            default: './fesm2022/semantic-icons-brands-24-solid.mjs',
          },
        },
      }),
    );
    write(
      join(output, 'fesm2022/semantic-icons-brands.mjs'),
      bundle({ SiGitHubIcon: 'M1 1', SiXIcon: 'M2 2' }),
    );
    write(join(output, 'fesm2022/semantic-icons-brands.mjs.map'), '{}');
    write(
      join(output, 'fesm2022/semantic-icons-brands-24-solid.mjs'),
      bundle({ SiXIcon: 'M3 3' }),
    );
  });

  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it('writes each icon in a file of its own', () => {
    expect(splitIcons(source, output)).toBe(3);

    const icon = read('icons/git-hub-icon.mjs');
    expect(icon).toContain('import * as i0 from "@angular/core";');
    expect(icon).toContain('var SiGitHubIcon = class SiGitHubIcon {');
    expect(icon).toContain('i0.ɵɵngDeclareClassMetadata({');
    expect(icon).toContain('export { SiGitHubIcon };');
    expect(icon).not.toContain('SiXIcon');
    expect(icon).not.toContain('sourceMappingURL');
  });

  it('keeps the entry point: the same icons, from their files', () => {
    splitIcons(source, output);

    expect(read('fesm2022/semantic-icons-brands.mjs')).toBe(
      `export { SiGitHubIcon } from '../icons/git-hub-icon.mjs';
export { SiXIcon } from '../icons/x-icon.mjs';
`,
    );
    // It mapped the file that was one.
    expect(
      existsSync(join(output, 'fesm2022/semantic-icons-brands.mjs.map')),
    ).toBe(false);
  });

  it('lets an icon be imported alone, typed as in the entry point', () => {
    splitIcons(source, output);

    expect(exportsOf()).toMatchObject({
      '.': { default: './fesm2022/semantic-icons-brands.mjs' },
      './*-icon': {
        types: './icons/*-icon.d.ts',
        default: './icons/*-icon.mjs',
      },
    });
    expect(read('icons/git-hub-icon.d.ts')).toBe(
      "export { SiGitHubIcon } from '../types/semantic-icons-brands.js';\n",
    );
  });

  it('splits every entry point', () => {
    splitIcons(source, output);

    expect(read('icons/x-icon.mjs')).toContain('M2 2');
    expect(read('icons/24/solid/x-icon.mjs')).toContain('M3 3');
    expect(read('fesm2022/semantic-icons-brands-24-solid.mjs')).toBe(
      "export { SiXIcon } from '../icons/24/solid/x-icon.mjs';\n",
    );
    expect(read('icons/24/solid/x-icon.d.ts')).toBe(
      "export { SiXIcon } from '../../../types/semantic-icons-brands-24-solid.js';\n",
    );
    // `*` matches slashes: one pattern for them all.
    expect(Object.keys(exportsOf())).toEqual([
      './package.json',
      '.',
      './24/solid',
      './*-icon',
    ]);
  });

  it('leaves a package already split as it is', () => {
    splitIcons(source, output);
    const files = [
      'package.json',
      'fesm2022/semantic-icons-brands.mjs',
      'icons/git-hub-icon.mjs',
    ];
    const before = files.map(read);

    expect(splitIcons(source, output)).toBe(0);
    expect(files.map(read)).toEqual(before);
  });

  it('refuses a file it does not understand', () => {
    const file = join(output, 'fesm2022/semantic-icons-brands.mjs');

    writeFileSync(
      file,
      bundle({ SiXIcon: 'M2 2' }, 'const shared = input();\n'),
    );
    expect(() => splitIcons(source, output)).toThrow('const shared = input()');

    writeFileSync(file, bundle({ SiNewIcon: 'M4 4' }));
    expect(() => splitIcons(source, output)).toThrow('SiNewIcon');
  });
});
