import { Tree, readJson, updateJson } from '@nx/devkit';
import * as path from 'path';

export function updateIconDescription(
  tree: Tree,
  libraryPath: string,
  label: string,
  upstreamPackage = label,
) {
  const { version } = readJson<{ version: string }>(
    tree,
    path.join('node_modules', upstreamPackage, 'package.json'),
  );
  const manifest = path.join(libraryPath, 'package.json');
  if (tree.exists(manifest)) {
    updateJson(tree, manifest, (pkg) => {
      pkg.description = `Icons generated based on ${label} v${version}`;
      return pkg;
    });
  }
  return version;
}
