import { Tree } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { CircleFlagsGeneratorSchema } from './schema';

export async function circleFlagsGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: CircleFlagsGeneratorSchema,
) {
  await generateIconSet(tree, {
    libraryPath: 'libs/circle-flags',
    variants: [
      { source: 'node_modules/circle-flags/flags' },
      { source: 'node_modules/circle-flags/flags/other', destination: 'other' },
      {
        source: 'node_modules/circle-flags/flags/language',
        destination: 'language',
      },
    ],
    suffix: 'FlagIcon',
    description: { upstreamPackage: 'circle-flags', label: 'circle-flags' },
  });
}

export default circleFlagsGenerator;
