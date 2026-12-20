import {
  Tree,
  formatFiles,
  generateFiles,
  names,
  readJson,
  updateJson,
} from '@nx/devkit';
import * as path from 'path';

import { SvgAttributes, getSvgAttributes, getSvgTagContent } from '../index';

/** One entry point of an icon library, built from one folder of SVG files. */
export interface IconSetVariant {
  /** Folder of source SVG files, relative to the workspace root. */
  source: string;
  /**
   * Entry point folder, relative to the library root (e.g. `24/solid`).
   * Leave empty for the library's primary entry point.
   */
  destination?: string;
  /**
   * Also read SVG files in sub-folders of `source`. By default sub-folders are
   * skipped, which lets a variant sit inside another variant's source folder.
   */
  recursive?: boolean;
}

/** Static attributes added to the host `<svg>` element of every icon. */
export interface IconSetHostAttributes {
  /** Placed before `aria-hidden`. */
  start?: Record<string, string>;
  /** Placed right after `aria-hidden`. */
  afterAriaHidden?: Record<string, string>;
  /** Placed after every other attribute. */
  end?: Record<string, string>;
}

/** An icon that was just written to the tree. */
export interface GeneratedIcon {
  /** Source file name without its extension (e.g. `arrow-left`). */
  name: string;
  /** Raw content of the source SVG file. */
  svgFileContent: string;
  /** Path of the generated component file, relative to the workspace root. */
  componentPath: string;
  variant: IconSetVariant;
}

export interface IconSetConfig {
  /** Library root, relative to the workspace root (e.g. `libs/heroicons`). */
  libraryPath: string;
  variants: IconSetVariant[];
  /**
   * Word appended to every component name, after the icon name.
   * Defaults to `Icon` (`SiArrowLeftIcon`); `FlagIcon` gives `SiFrFlagIcon`.
   */
  suffix?: string;
  /** Return false to skip an icon. Receives the source file name without its extension. */
  filter?: (name: string) => boolean;
  /** Values used for `<svg>` attributes that a source file does not set. */
  defaultAttributes?: Partial<SvgAttributes>;
  hostAttributes?: IconSetHostAttributes;
  /**
   * Sets the library's package.json description to
   * `Icons generated based on <label> v<version of the upstream package>`.
   */
  description?: {
    /** npm name of the upstream package, as found in node_modules. */
    upstreamPackage: string;
    label: string;
  };
  /** Called after each icon component is written. */
  onIconGenerated?: (icon: GeneratedIcon) => void;
}

export interface IconNames {
  fileName: string;
  className: string;
  selector: string;
}

/** Derives the file, class and selector names of an icon component. */
export function getIconNames(name: string, suffix = 'Icon'): IconNames {
  const { fileName, className } = names(name);
  const suffixFileName = names(suffix).fileName;

  return {
    fileName: `${fileName}-${suffixFileName}`,
    className: `Si${className}${suffix}`,
    selector: `si${className}${suffix}`,
  };
}

/**
 * Generates one Angular component per SVG file for every variant of an icon
 * set, writes each variant's `index.ts`, then formats the changed files.
 */
export async function generateIconSet(
  tree: Tree,
  config: IconSetConfig,
): Promise<void> {
  for (const variant of config.variants) {
    generateVariant(tree, config, variant);
  }

  if (config.description) {
    updateDescription(tree, config.libraryPath, config.description);
  }

  await formatFiles(tree);
}

function generateVariant(
  tree: Tree,
  config: IconSetConfig,
  variant: IconSetVariant,
) {
  const destination = path.join(
    config.libraryPath,
    variant.destination ?? '',
    'src',
  );
  const iconsPath = path.join(destination, 'icons');

  // Nx cancels a directory deletion when a file is written inside it.
  const obsoleteFiles = new Set(tree.children(iconsPath));
  const exports: string[] = [];

  for (const filePath of listSvgFiles(
    tree,
    variant.source,
    variant.recursive,
  )) {
    const name = path.parse(filePath).name;

    if (config.filter && !config.filter(name)) {
      continue;
    }

    const svgFileContent = tree.read(filePath, 'utf-8') ?? '';
    const iconNames = getIconNames(name, config.suffix);

    generateFiles(tree, path.join(__dirname, 'files', 'component'), iconsPath, {
      ...getTemplateAttributes(svgFileContent, config.defaultAttributes),
      ...getTemplateHostAttributes(config.hostAttributes),
      svgTagContent: getSvgTagContent(svgFileContent),
      svgFileName: iconNames.fileName,
      svgClassName: iconNames.className,
      svgSelector: iconNames.selector,
    });

    const componentFile = `${iconNames.fileName}.ts`;
    obsoleteFiles.delete(componentFile);
    exports.push(`export * from './icons/${iconNames.fileName}';`);

    config.onIconGenerated?.({
      name,
      svgFileContent,
      componentPath: path.join(iconsPath, componentFile),
      variant,
    });
  }

  for (const file of obsoleteFiles) {
    tree.delete(path.join(iconsPath, file));
  }

  tree.write(path.join(destination, 'index.ts'), exports.join('\n') + '\n');
}

/** Lists the SVG files of a folder, in the order the tree returns them. */
function listSvgFiles(tree: Tree, folder: string, recursive = false): string[] {
  const files: string[] = [];

  for (const child of tree.children(folder)) {
    const childPath = path.join(folder, child);

    if (!tree.isFile(childPath)) {
      if (recursive) {
        files.push(...listSvgFiles(tree, childPath, recursive));
      }
    } else if (path.extname(child).toLowerCase() === '.svg') {
      files.push(childPath);
    }
  }

  return files;
}

function getTemplateAttributes(
  svgFileContent: string,
  defaultAttributes: Partial<SvgAttributes> = {},
): SvgAttributes {
  const attributes = getSvgAttributes(svgFileContent);

  for (const key of Object.keys(attributes) as (keyof SvgAttributes)[]) {
    attributes[key] = attributes[key] || defaultAttributes[key] || null;
  }

  return attributes;
}

function getTemplateHostAttributes(hostAttributes: IconSetHostAttributes = {}) {
  return {
    hostAttributesStart: Object.entries(hostAttributes.start ?? {}),
    hostAttributesAfterAriaHidden: Object.entries(
      hostAttributes.afterAriaHidden ?? {},
    ),
    hostAttributesEnd: Object.entries(hostAttributes.end ?? {}),
  };
}

function updateDescription(
  tree: Tree,
  libraryPath: string,
  description: NonNullable<IconSetConfig['description']>,
) {
  const { version } = readJson<{ version: string }>(
    tree,
    path.join('node_modules', description.upstreamPackage, 'package.json'),
  );

  updateJson(tree, path.join(libraryPath, 'package.json'), (packageJson) => {
    packageJson.description = `Icons generated based on ${description.label} v${version}`;
    return packageJson;
  });
}
