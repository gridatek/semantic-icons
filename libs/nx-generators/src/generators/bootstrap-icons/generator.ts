import { Tree } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { BootstrapIconsGeneratorSchema } from './schema';

export async function bootstrapIconsGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: BootstrapIconsGeneratorSchema,
) {
  await generateIconSet(tree, {
    libraryPath: 'libs/bootstrap-icons',
    variants: [{ source: 'node_modules/bootstrap-icons/icons' }],
    description: {
      upstreamPackage: 'bootstrap-icons',
      label: 'bootstrap-icons',
    },
  });
}

export default bootstrapIconsGenerator;
