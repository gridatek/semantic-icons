import { Tree } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { RemixiconGeneratorSchema } from './schema';

export async function remixiconGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: RemixiconGeneratorSchema,
) {
  await generateIconSet(tree, {
    libraryPath: 'libs/remixicon',
    variants: [{ source: 'node_modules/remixicon/icons', recursive: true }],
  });
}

export default remixiconGenerator;
