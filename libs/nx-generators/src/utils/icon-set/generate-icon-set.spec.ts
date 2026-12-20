import { Tree, readJson } from '@nx/devkit';
import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { generateIconSet, getIconNames } from './generate-icon-set';

// The in-memory workspace has no formatter set up, so assertions below check
// the template's raw output; formatting is covered by regenerating the libraries.
jest.mock('@nx/devkit', () => ({
  ...jest.requireActual('@nx/devkit'),
  formatFiles: jest.fn(),
}));

const strokeSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>`;
const plainSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8"/></svg>`;

describe('getIconNames', () => {
  it('derives file, class and selector names with the default suffix', () => {
    expect(getIconNames('arrow-left')).toEqual({
      fileName: 'arrow-left-icon',
      className: 'SiArrowLeftIcon',
      selector: 'siArrowLeftIcon',
    });
  });

  it('applies a custom suffix to every name', () => {
    expect(getIconNames('fr', 'FlagIcon')).toEqual({
      fileName: 'fr-flag-icon',
      className: 'SiFrFlagIcon',
      selector: 'siFrFlagIcon',
    });
  });
});

describe('generateIconSet', () => {
  let tree: Tree;

  beforeEach(() => {
    tree = createTreeWithEmptyWorkspace();
    tree.write('libs/test-icons/package.json', '{ "name": "test-icons" }');
    tree.write(
      'node_modules/test-icons/package.json',
      '{ "version": "1.2.3" }',
    );
    tree.write('node_modules/test-icons/icons/arrow-left.svg', strokeSvg);
    tree.write('node_modules/test-icons/icons/circle.svg', plainSvg);
    tree.write('node_modules/test-icons/icons/README.md', '# not an icon');
    tree.write('node_modules/test-icons/icons/nested/square.svg', plainSvg);
  });

  const read = (filePath: string) => tree.read(filePath, 'utf-8') ?? '';

  it('writes one component per SVG file and an index exporting them', async () => {
    await generateIconSet(tree, {
      libraryPath: 'libs/test-icons',
      variants: [{ source: 'node_modules/test-icons/icons' }],
    });

    expect(tree.children('libs/test-icons/src/icons').sort()).toEqual([
      'arrow-left-icon.ts',
      'circle-icon.ts',
    ]);
    expect(read('libs/test-icons/src/index.ts')).toBe(
      "export * from './icons/arrow-left-icon';\n" +
        "export * from './icons/circle-icon';\n",
    );

    const component = read('libs/test-icons/src/icons/arrow-left-icon.ts');
    expect(component).toContain("selector: 'svg[siArrowLeftIcon]'");
    expect(component).toContain('export class SiArrowLeftIcon');
    expect(component).toContain('<svg:path d="M5 12h14"/>');
    expect(component).toContain(
      "readonly strokeWidth = input<string | number>('2'",
    );
    expect(component).toContain("'[attr.stroke-linejoin]': 'strokeLinejoin()'");
  });

  it('only binds the attributes the source SVG sets', async () => {
    await generateIconSet(tree, {
      libraryPath: 'libs/test-icons',
      variants: [{ source: 'node_modules/test-icons/icons' }],
    });

    const component = read('libs/test-icons/src/icons/circle-icon.ts');
    expect(component).toContain(
      "readonly viewBox = input<string>('0 0 16 16')",
    );
    expect(component).not.toContain('fill');
    expect(component).not.toContain('stroke');
    expect(component).not.toContain('width');
  });

  it('reads sub-folders only for recursive variants', async () => {
    await generateIconSet(tree, {
      libraryPath: 'libs/test-icons',
      variants: [
        { source: 'node_modules/test-icons/icons', destination: 'flat' },
        {
          source: 'node_modules/test-icons/icons',
          destination: 'deep',
          recursive: true,
        },
      ],
    });

    expect(tree.exists('libs/test-icons/flat/src/icons/square-icon.ts')).toBe(
      false,
    );
    expect(tree.exists('libs/test-icons/deep/src/icons/square-icon.ts')).toBe(
      true,
    );
  });

  it('removes components whose icon no longer exists upstream', async () => {
    tree.write('libs/test-icons/src/icons/removed-icon.ts', 'export {};');

    await generateIconSet(tree, {
      libraryPath: 'libs/test-icons',
      variants: [{ source: 'node_modules/test-icons/icons' }],
    });

    expect(tree.exists('libs/test-icons/src/icons/removed-icon.ts')).toBe(
      false,
    );
    expect(tree.exists('libs/test-icons/src/icons/circle-icon.ts')).toBe(true);
  });

  it('stages deletion of obsolete files from a previous run on disk', async () => {
    const root = mkdtempSync(join(tmpdir(), 'nx-icons-'));
    try {
      tree.root = root;
      const iconsPath = 'libs/test-icons/src/icons';
      const obsolete = `${iconsPath}/obsolete-icon.ts`;
      mkdirSync(join(root, iconsPath), { recursive: true });
      writeFileSync(join(root, obsolete), 'export {};');

      await generateIconSet(tree, {
        libraryPath: 'libs/test-icons',
        variants: [{ source: 'node_modules/test-icons/icons' }],
      });

      expect(tree.listChanges()).toContainEqual(
        expect.objectContaining({ path: obsolete, type: 'DELETE' }),
      );
      expect(tree.exists(`${iconsPath}/circle-icon.ts`)).toBe(true);
      expect(existsSync(join(root, obsolete))).toBe(true);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it('applies suffix, filter and default attributes', async () => {
    await generateIconSet(tree, {
      libraryPath: 'libs/test-icons',
      variants: [{ source: 'node_modules/test-icons/icons' }],
      suffix: 'FlagIcon',
      filter: (name) => name !== 'arrow-left',
      defaultAttributes: { fill: 'currentColor' },
    });

    expect(tree.children('libs/test-icons/src/icons')).toEqual([
      'circle-flag-icon.ts',
    ]);
    const component = read('libs/test-icons/src/icons/circle-flag-icon.ts');
    expect(component).toContain('export class SiCircleFlagIcon');
    expect(component).toContain(
      "readonly fill = input<string>('currentColor')",
    );
  });

  it('places static host attributes in their slots', async () => {
    await generateIconSet(tree, {
      libraryPath: 'libs/test-icons',
      variants: [{ source: 'node_modules/test-icons/icons' }],
      hostAttributes: {
        start: { role: 'img' },
        afterAriaHidden: { 'data-a': 'a' },
        end: { 'data-z': 'z' },
      },
    });

    const host = read('libs/test-icons/src/icons/circle-icon.ts')
      .split('host: {')[1]
      .split('},')[0]
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    expect(host).toEqual([
      "'role': 'img',",
      "'[attr.aria-hidden]': 'ariaHidden()',",
      "'data-a': 'a',",
      "'[attr.xmlns]': 'xmlns',",
      "'[attr.viewBox]': 'viewBox()',",
      "'data-z': 'z',",
    ]);
  });

  it('updates the package description from the upstream version', async () => {
    await generateIconSet(tree, {
      libraryPath: 'libs/test-icons',
      variants: [{ source: 'node_modules/test-icons/icons' }],
    });

    expect(readJson(tree, 'libs/test-icons/package.json').description).toBe(
      'Icons generated based on test-icons v1.2.3',
    );
  });

  it('uses the installed scoped package version and keeps the library label', async () => {
    tree.write('node_modules/@vendor/svg/package.json', '{"version":"2.0.1"}');
    tree.write('node_modules/@vendor/svg/icons/circle.svg', plainSvg);
    await generateIconSet(tree, {
      libraryPath: 'libs/test-icons',
      upstreamPackage: '@vendor/svg',
      variants: [{ source: 'node_modules/@vendor/svg/icons' }],
    });

    expect(readJson(tree, 'libs/test-icons/package.json').description).toBe(
      'Icons generated based on test-icons v2.0.1',
    );
  });

  it('reports each generated icon', async () => {
    const generated: string[] = [];

    await generateIconSet(tree, {
      libraryPath: 'libs/test-icons',
      variants: [{ source: 'node_modules/test-icons/icons' }],
      onIconGenerated: ({ name, componentPath, svgFileContent }) => {
        expect(svgFileContent).toContain('<svg');
        expect(read(componentPath)).toContain('@Component');
        generated.push(name);
      },
    });

    expect(generated).toEqual(['arrow-left', 'circle']);
  });
});
