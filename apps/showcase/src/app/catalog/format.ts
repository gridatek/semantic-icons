import type { Appearance, Artwork, Icon } from './catalog';

export function fixedPalette(icon: Icon) {
  return ['circle-flags', 'flag-icons', 'lineicons'].includes(icon.entry.lib);
}

// Keep native brand colors legible against either theme.
export function contrastSurface(
  icon: Icon,
  art: Artwork,
  style: Appearance,
  dark: boolean,
) {
  if (icon.entry.lib === 'lineicons' && dark) return '#f5f4fa';
  const ink = style.color || art.attributes['fill'];
  if (!/^#[\da-f]{6}$/i.test(ink)) return '';
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(ink.slice(i, i + 2), 16));
  const lightness = (299 * r + 587 * g + 114 * b) / 1000;
  if (lightness < 85 && dark) return '#f5f4fa';
  if (lightness > 195 && !dark) return '#282638';
  return '';
}

export function svg(art: Artwork, style: Appearance) {
  const attrs = { ...art.attributes };
  if (!attrs['fill'] && !attrs['stroke']) attrs['fill'] = 'currentColor';
  if (style.stroke && attrs['stroke-width'])
    attrs['stroke-width'] = String(style.stroke);
  if (style.color && attrs['fill']?.startsWith('#'))
    attrs['fill'] = style.color;
  const color = style.color ? ' color="' + style.color + '"' : '';
  const props = Object.entries(attrs)
    .map(([k, v]) => k + '="' + v + '"')
    .join(' ');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${style.size}" height="${style.size}" ${props}${color}>${art.body}</svg>`;
}

export function preview(art: Artwork, appearance: Appearance, dark: boolean) {
  const code = svg(art, appearance);
  const ink = dark ? '#edeaf6' : '#20202b';
  const tinted = appearance.color
    ? code
    : code.replace('<svg ', `<svg color="${ink}" `);
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(tinted);
}

export function markup(icon: Icon, art: Artwork, style: Appearance) {
  const attrs = art.attributes;
  const color = style.color ? ' color="' + style.color + '"' : '';
  const fill =
    style.color && attrs['fill']?.startsWith('#')
      ? ' fill="' + style.color + '"'
      : !attrs['fill'] && !attrs['stroke']
        ? ' fill="currentColor"'
        : '';
  const stroke =
    style.stroke && attrs['stroke-width']
      ? ' stroke-width="' + style.stroke + '"'
      : '';
  return `<svg si${icon.name}Icon width="${style.size}" height="${style.size}"${color}${fill}${stroke}></svg>`;
}
export function snippet(icon: Icon, art: Artwork, style: Appearance) {
  const component = 'Si' + icon.name + 'Icon';
  return `import { Component } from '@angular/core';
import { ${component} } from '@semantic-icons/${icon.path}';

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [${component}],
  template: '${markup(icon, art, style)}',
})
export class IconExample {}`;
}
