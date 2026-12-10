import { Tree } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { FeatherIconsGeneratorSchema } from './schema';

export async function featherIconsGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: FeatherIconsGeneratorSchema,
) {
  await generateIconSet(tree, {
    libraryPath: 'libs/feather-icons',
    variants: [{ source: 'node_modules/feather-icons/dist/icons' }],
  });
}

export default featherIconsGenerator;
