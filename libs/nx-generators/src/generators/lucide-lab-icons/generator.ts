import { Tree } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { LucideLabIconsGeneratorSchema } from './schema';

export async function lucideLabIconsGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: LucideLabIconsGeneratorSchema,
) {
  await generateIconSet(tree, {
    libraryPath: 'libs/lucide-lab-icons',
    variants: [{ source: 'node_modules/@lucide/lab/icons' }],
    hostAttributes: { end: { 'data-slot': 'icon' } },
    description: { upstreamPackage: '@lucide/lab', label: 'lucide-lab-icons' },
  });
}

export default lucideLabIconsGenerator;
