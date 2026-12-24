import { ExecutorContext, logger } from '@nx/devkit';
import { join } from 'path';

import { SplitIconsExecutorSchema } from './schema';
import { splitIcons } from './split-icons';

/** Gives each icon of a built library a file of its own. */
export default async function runExecutor(
  options: SplitIconsExecutorSchema,
  context: ExecutorContext,
): Promise<{ success: boolean }> {
  const project = context.projectsConfigurations.projects[context.projectName];

  try {
    const count = splitIcons(
      join(context.root, project.root),
      join(context.root, 'dist', project.root),
    );
    logger.info(count ? `Split ${count} icons` : 'The icons are already split');
    return { success: true };
  } catch (error) {
    logger.error(error);
    return { success: false };
  }
}
