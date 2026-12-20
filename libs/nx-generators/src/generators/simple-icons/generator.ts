import {
  Tree,
  formatFiles,
  generateFiles,
  logger,
  names,
  readJson,
  readJsonFile,
  updateJson,
  writeJson,
} from '@nx/devkit';
import { decode } from 'html-entities';
import * as path from 'path';
import type { SimpleIcon } from 'simple-icons';

import { getSvgAttributes, getSvgTagContent } from '../../utils';
import { SimpleIconsGeneratorSchema } from './schema';

type IconMetadata = Pick<SimpleIcon, 'slug' | 'title' | 'hex'>;

function validateBrandNames(
  brands: Record<string, string>,
  metadata: Map<string, IconMetadata>,
  slugs: string[],
) {
  const errors: string[] = [];
  const owners = new Map<string, string>();
  const removed: string[] = [];

  for (const slug of new Set([...metadata.keys(), ...slugs])) {
    if (!Object.hasOwn(brands, slug)) {
      errors.push(`Missing "${slug}" (${metadata.get(slug)?.title ?? slug})`);
    }
  }

  for (const [slug, name] of Object.entries(brands)) {
    if (typeof name !== 'string' || !/^[A-Z0-9][A-Za-z0-9]*$/.test(name)) {
      errors.push(`Invalid brand name "${name}" for "${slug}"`);
      continue;
    }

    // Angular attribute names must remain distinct even without case.
    const key = name.toLowerCase();
    const owner = owners.get(key);
    if (owner) {
      errors.push(`Duplicate name "${name}" for "${owner}" and "${slug}"`);
    }
    owners.set(key, slug);
    if (!metadata.has(slug)) removed.push(slug);
  }

  if (errors.length) {
    throw new Error(
      `Update brand-names.json before generating Simple Icons:\n${errors.join('\n')}`,
    );
  }
  if (removed.length) {
    logger.warn(
      `Slugs in brand-names.json missing from upstream: ${removed.join(', ')}`,
    );
  }
}

export async function simpleIconsGenerator(
  tree: Tree,
  options: SimpleIconsGeneratorSchema,
) {
  const library = options.libPath ?? 'libs/simple-icons';
  const source = options.sourcePath ?? 'node_modules/simple-icons/icons';
  const destination = path.join(library, 'src', 'icons');
  const { version } = readJson<{ version: string }>(
    tree,
    'node_modules/simple-icons/package.json',
  );
  const data = readJson<IconMetadata[]>(
    tree,
    'node_modules/simple-icons/data/simple-icons.json',
  );
  const metadata = new Map(data.map((icon) => [icon.slug, icon]));
  const brands = readJsonFile<Record<string, string>>(
    path.join(__dirname, 'brand-names.json'),
  );
  const slugs = tree
    .children(source)
    .filter(
      (file) => file.endsWith('.svg') && tree.isFile(path.join(source, file)),
    )
    .map((file) => file.slice(0, -4));

  // Naming errors always abort the entire run, even without --strict.
  validateBrandNames(brands, metadata, slugs);
  if (!slugs.length) throw new Error(`No SVG files found in ${source}`);

  const obsolete = new Set(tree.children(destination));
  const exports: string[] = [];
  const errors: string[] = [];

  for (const slug of slugs) {
    try {
      const svg = tree.read(path.join(source, `${slug}.svg`), 'utf-8');
      if (!svg) throw new Error('Empty or unreadable SVG');
      const title = /<title>(.*?)<\/title>/.exec(svg)?.[1];
      if (!title) throw new Error('Missing SVG title');
      const svgTagContent = getSvgTagContent(svg, true);
      if (!svgTagContent.trim()) throw new Error('Empty SVG content');

      const brand = brands[slug];
      const svgFileName = `${names(brand).fileName}-icon`;
      const hex = metadata.get(slug)?.hex;
      const brandColor = hex ? `#${hex}` : undefined;
      const attributes = getSvgAttributes(svg);
      generateFiles(
        tree,
        path.join(__dirname, 'files', 'component'),
        destination,
        {
          ...attributes,
          viewBox: attributes.viewBox || '0 0 24 24',
          fill: brandColor || attributes.fill || 'currentColor',
          svgTagContent,
          svgFileName,
          svgClassName: `Si${brand}Icon`,
          svgSelector: `si${brand}Icon`,
          iconTitle: decode(title),
          brandColor,
        },
      );
      obsolete.delete(`${svgFileName}.ts`);
      exports.push(`export * from './icons/${svgFileName}';`);
    } catch (error) {
      const message = `Failed to process ${slug}.svg: ${error}`;
      if (options.strict) throw new Error(message, { cause: error });
      errors.push(message);
      logger.error(message);
    }
  }

  if (!exports.length) throw new Error('No Simple Icons were generated');
  for (const file of obsolete) tree.delete(path.join(destination, file));
  tree.write(
    path.join(library, 'src', 'index.ts'),
    exports.sort().join('\n') + '\n',
  );

  const processed = exports.length;
  if (tree.exists(path.join(library, 'package.json'))) {
    updateJson(tree, path.join(library, 'package.json'), (pkg) => {
      pkg.description = `Angular components for Simple Icons v${version} - ${processed} icons`;
      return pkg;
    });
  }

  const reportPath = 'apps/showcase/public/simple-icons-generation-report.json';
  const total = slugs.length;
  const failed = errors.length;
  const report = {
    version,
    stats: { total, processed, failed, skipped: 0, errors },
    summary: { success: processed, failed, skipped: 0, total },
  };
  // Preserve the timestamp when regeneration produces the same report.
  const previous = tree.exists(reportPath) ? readJson(tree, reportPath) : {};
  if (
    JSON.stringify({ ...previous, timestamp: undefined }) !==
    JSON.stringify(report)
  ) {
    writeJson(tree, reportPath, {
      timestamp: new Date().toISOString(),
      ...report,
    });
  }
  await formatFiles(tree);
  logger.info(`Generated ${processed} Simple Icons (${failed} failed).`);
}

export default simpleIconsGenerator;
