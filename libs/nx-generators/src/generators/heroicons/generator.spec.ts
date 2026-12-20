import { readJson, writeJsonFile } from '@nx/devkit';
import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';

import { heroiconsGenerator } from './generator';

jest.mock('@nx/devkit', () => ({
  ...jest.requireActual('@nx/devkit'),
  formatFiles: jest.fn(),
  writeJsonFile: jest.fn(),
}));

jest.mock('../../utils/format-content-sync', () => ({
  formatContentSync: (content: string) => content,
}));

it('stages the Heroicons showcase list in the tree for dry runs', async () => {
  const tree = createTreeWithEmptyWorkspace();
  tree.write('libs/heroicons/package.json', '{}');
  tree.write('node_modules/heroicons/package.json', '{"version":"1.0.0"}');
  tree.write('node_modules/heroicons/16/solid/star.svg', '<svg><path/></svg>');

  await heroiconsGenerator(tree, {});

  expect(writeJsonFile).not.toHaveBeenCalled();
  expect(readJson(tree, 'apps/showcase/public/heroicons.json')).toEqual([
    expect.objectContaining({ id: 'heroicons-16-solid-star' }),
  ]);
});
