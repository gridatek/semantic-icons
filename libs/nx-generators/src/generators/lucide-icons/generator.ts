import { Tree, readJson } from '@nx/devkit';

import { generateIconSet } from '../../utils/icon-set/generate-icon-set';
import { LucideIconsGeneratorSchema } from './schema';

export async function lucideIconsGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: LucideIconsGeneratorSchema,
) {
  // Only icons listed in tags.json are published icons; skip the rest.
  const tags = readJson<Record<string, string[]>>(
    tree,
    'node_modules/lucide-static/tags.json',
  );

  await generateIconSet(tree, {
    libraryPath: 'libs/lucide-icons',
    variants: [{ source: 'node_modules/lucide-static/icons' }],
    filter: (name) => !!tags[name],
    hostAttributes: { end: { 'data-slot': 'icon' } },
    description: { upstreamPackage: 'lucide-static', label: 'lucide-icons' },
  });
}

export default lucideIconsGenerator;
