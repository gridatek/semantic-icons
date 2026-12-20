import { Tree } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { IoniconsGeneratorSchema } from './schema';

export async function ioniconsGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: IoniconsGeneratorSchema,
) {
  await generateIconSet(tree, {
    libraryPath: 'libs/ionicons',
    variants: [{ source: 'node_modules/ionicons/dist/svg' }],
  });
}

export default ioniconsGenerator;
