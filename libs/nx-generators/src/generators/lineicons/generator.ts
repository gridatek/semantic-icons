import { Tree } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { LineiconsGeneratorSchema } from './schema';

export async function lineiconsGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: LineiconsGeneratorSchema,
) {
  await generateIconSet(tree, {
    libraryPath: 'libs/lineicons',
    variants: [{ source: 'node_modules/lineicons/assets/svgs/regular' }],
  });
}

export default lineiconsGenerator;
