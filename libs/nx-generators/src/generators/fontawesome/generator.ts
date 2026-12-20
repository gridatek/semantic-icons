import { Tree } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { FontawesomeGeneratorSchema } from './schema';

export async function fontawesomeGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: FontawesomeGeneratorSchema,
) {
  await generateIconSet(tree, {
    libraryPath: 'libs/fontawesome',
    upstreamPackage: '@fortawesome/fontawesome-free',
    variants: [
      { source: 'svgs', destination: 'cropped' },
      { source: 'svgs-full', destination: 'full' },
    ].flatMap(({ source, destination }) =>
      ['brands', 'regular', 'solid'].map((style) => ({
        source: `node_modules/@fortawesome/fontawesome-free/${source}/${style}`,
        destination: `${destination}/${style}`,
      })),
    ),
    defaultAttributes: { fill: 'currentColor' },
  });
}

export default fontawesomeGenerator;
