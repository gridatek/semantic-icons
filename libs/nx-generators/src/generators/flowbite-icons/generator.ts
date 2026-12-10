import { Tree } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { FlowbiteIconsGeneratorSchema } from './schema';

export async function flowbiteIconsGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: FlowbiteIconsGeneratorSchema,
) {
  await generateIconSet(tree, {
    libraryPath: 'libs/flowbite-icons',
    variants: [
      {
        source: 'node_modules/flowbite-icons/src/solid',
        destination: 'solid',
        recursive: true,
      },
      {
        source: 'node_modules/flowbite-icons/src/outline',
        destination: 'outline',
        recursive: true,
      },
    ],
  });
}

export default flowbiteIconsGenerator;
