import { Tree, workspaceRoot, writeJsonFile } from '@nx/devkit';
import * as path from 'path';

import { Icon } from '../../types';
import { formatContentSync } from '../../utils/format-content-sync';
import {
  IconSetVariant,
  generateIconSet,
} from '../../utils/icon-set/generate-icon-set';
import { HeroiconsGeneratorSchema } from './schema';

const variants: (IconSetVariant & {
  size: Icon['size'];
  type: Icon['type'];
})[] = [
  { size: 16, type: 'solid' },
  { size: 20, type: 'solid' },
  { size: 24, type: 'outline' },
  { size: 24, type: 'solid' },
].map(({ size, type }) => ({
  size: size as Icon['size'],
  type: type as Icon['type'],
  source: `node_modules/heroicons/${size}/${type}`,
  destination: `${size}/${type}`,
}));

export async function heroiconsGenerator(
  tree: Tree,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  options: HeroiconsGeneratorSchema,
) {
  // Icon list used by the showcase app.
  const icons: Icon[] = [];

  await generateIconSet(tree, {
    libraryPath: 'libs/heroicons',
    variants,
    hostAttributes: { afterAriaHidden: { 'data-slot': 'icon' } },
    description: { upstreamPackage: 'heroicons', label: 'heroicons' },
    onIconGenerated: ({ name, svgFileContent, componentPath, variant }) => {
      const { size, type } = variant as (typeof variants)[number];

      icons.push({
        name,
        size,
        type,
        id: `heroicons-${size}-${type}-${name}`,
        svgContent: svgFileContent,
        tags: [],
        componentContent: formatContentSync(tree.read(componentPath, 'utf-8')),
      });
    },
  });

  writeJsonFile(
    path.join(workspaceRoot, 'apps', 'showcase', 'public', 'heroicons.json'),
    icons,
  );
}

export default heroiconsGenerator;
