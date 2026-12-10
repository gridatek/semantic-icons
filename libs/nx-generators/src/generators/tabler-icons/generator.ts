import { Tree } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { TablerIconsGeneratorSchema } from './schema';

export async function tablerIconsGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: TablerIconsGeneratorSchema,
) {
  await generateIconSet(tree, {
    libraryPath: 'libs/tabler-icons',
    variants: [
      {
        source: 'node_modules/@tabler/icons/icons/filled',
        destination: 'filled',
      },
      {
        source: 'node_modules/@tabler/icons/icons/outline',
        destination: 'outline',
      },
    ],
    hostAttributes: { start: { role: 'img' } },
    description: { upstreamPackage: '@tabler/icons', label: 'tabler-icons' },
  });
}

export default tablerIconsGenerator;
