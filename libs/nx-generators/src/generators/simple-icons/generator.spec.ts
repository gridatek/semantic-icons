import {
  Tree,
  logger,
  readJson,
  readJsonFile,
  workspaceRoot,
  writeJson,
} from '@nx/devkit';
import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import * as path from 'path';

import { simpleIconsGenerator } from './generator';

jest.mock('@nx/devkit', () => ({
  ...jest.requireActual('@nx/devkit'),
  readJsonFile: jest.fn(jest.requireActual('@nx/devkit').readJsonFile),
  formatFiles: jest.fn(),
}));

const metadataPath = 'node_modules/simple-icons/data/simple-icons.json';
const source = 'node_modules/simple-icons/icons';
const output = 'libs/simple-icons/src/icons';
const github = { slug: 'github', title: 'GitHub', hex: '181717' };

describe('Simple Icons brand names', () => {
  let tree: Tree;

  beforeEach(() => {
    tree = createTreeWithEmptyWorkspace();
    writeJson(tree, 'node_modules/simple-icons/package.json', {
      version: '16.41.0',
    });
    writeJson(tree, metadataPath, [github]);
    tree.write(
      `${source}/github.svg`,
      '<svg><title>GitHub</title><path d="M0 0"/></svg>',
    );
    tree.write(`${output}/github-icon.ts`, 'old component');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('records the upstream version in the package description', async () => {
    jest.mocked(readJsonFile).mockReturnValueOnce({ github: 'GitHub' });
    const manifest = 'libs/simple-icons/package.json';
    writeJson(tree, manifest, { description: 'old description' });

    await simpleIconsGenerator(tree, {});

    expect(readJson(tree, manifest).description).toBe(
      'Icons generated based on simple-icons v16.41.0',
    );
  });

  it('uses the committed names even if an upstream title changes', async () => {
    const data = readJsonFile<(typeof github)[]>(
      path.join(workspaceRoot, metadataPath),
    );
    writeJson(
      tree,
      metadataPath,
      data.map((icon) =>
        icon.slug === 'github' ? { ...icon, title: 'Renamed' } : icon,
      ),
    );
    await simpleIconsGenerator(tree, {});

    const component = tree.read(`${output}/git-hub-icon.ts`, 'utf-8');
    expect(component).toContain('export class SiGitHubIcon');
    expect(component).toContain('svg[siGitHubIcon]');
    expect(component).toContain("'data-brand-color': '#181717'");
    expect(tree.exists(`${output}/github-icon.ts`)).toBe(false);
    expect(tree.read('libs/simple-icons/src/index.ts', 'utf-8')).toBe(
      "export * from './icons/git-hub-icon';\n",
    );
  });

  it('lists all missing slugs before changing any files, even without strict mode', async () => {
    writeJson(tree, metadataPath, [
      github,
      { slug: 'newbrand', title: 'New Brand' },
      { slug: 'another', title: 'Another' },
    ]);
    tree.write(`${source}/extra.svg`, '<svg/>');
    const before = tree.listChanges();

    await expect(simpleIconsGenerator(tree, {})).rejects.toThrow(
      /brand-names\.json[\s\S]*newbrand.*New Brand[\s\S]*another.*Another[\s\S]*extra/,
    );
    expect(tree.listChanges()).toEqual(before);
  });

  it.each([
    [{ github: 'Git-Hub' }, 'Invalid brand name'],
    [{ github: 'GitHub', other: 'Github' }, 'Duplicate name'],
  ] as const)(
    'rejects invalid mappings %j before writing',
    async (brands, reason) => {
      jest.mocked(readJsonFile).mockReturnValueOnce(brands);
      const before = tree.listChanges();
      await expect(simpleIconsGenerator(tree, {})).rejects.toThrow(reason);
      expect(tree.listChanges()).toEqual(before);
    },
  );

  it('warns about removed upstream slugs without generating them', async () => {
    jest
      .mocked(readJsonFile)
      .mockReturnValueOnce({ github: 'GitHub', old: 'Old' });
    const warn = jest.spyOn(logger, 'warn').mockImplementation(() => undefined);
    await simpleIconsGenerator(tree, {});
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('old'));
    expect(tree.children(output)).toEqual(['git-hub-icon.ts']);
  });
});
