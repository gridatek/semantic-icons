import { Tree } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { FlagIconsGeneratorSchema } from './schema';

export async function flagIconsGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: FlagIconsGeneratorSchema,
) {
  await generateIconSet(tree, {
    libraryPath: 'libs/flag-icons',
    variants: [
      { source: 'node_modules/flag-icons/flags/1x1', destination: 'square' },
      { source: 'node_modules/flag-icons/flags/4x3', destination: 'rectangle' },
    ],
    suffix: 'FlagIcon',
  });
}

export default flagIconsGenerator;
