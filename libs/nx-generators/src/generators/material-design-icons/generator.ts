import { Tree } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { MaterialDesignIconsGeneratorSchema } from './schema';

export async function materialDesignIconsGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: MaterialDesignIconsGeneratorSchema,
) {
  await generateIconSet(tree, {
    libraryPath: 'libs/material-design-icons',
    upstreamPackage: '@material-design-icons/svg',
    variants: ['filled', 'outlined', 'round', 'sharp', 'two-tone'].map(
      (style) => ({
        source: `node_modules/@material-design-icons/svg/${style}`,
        destination: style,
      }),
    ),
  });
}

export default materialDesignIconsGenerator;
