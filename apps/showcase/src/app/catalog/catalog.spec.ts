import { Icon, searchIcons } from './catalog';
import { markup, snippet, svg } from './format';

function makeIcon(name: string): Icon {
  return {
    id: 'tabler-icons/outline/' + name,
    name,
    label: name,
    path: 'tabler-icons/outline',
    chunk: 'example',
    position: 0,
    keywords: name.toLowerCase(),
    entry: {
      lib: 'tabler-icons',
      variant: 'outline',
      version: '1.0.0',
      names: [name],
      chunks: ['example'],
    },
  };
}

describe('icon search', () => {
  const icons = [
    'FileHeart',
    'HeartOff',
    'Heart',
    'HeartHandshake',
    'MapPin',
  ].map(makeIcon);

  it('orders exact matches before prefixes and substrings', () => {
    expect(searchIcons(icons, 'heart').map((icon) => icon.name)).toEqual([
      'Heart',
      'HeartOff',
      'HeartHandshake',
      'FileHeart',
    ]);
  });
  it.each(['map pin', 'map-pin', 'SiMapPinIcon', 'siMapPinIcon'])(
    'finds %s',
    (query) => {
      expect(searchIcons(icons, query)).toEqual([icons[4]]);
    },
  );
});

describe('code and downloads', () => {
  const icon = makeIcon('Heart');
  const art = {
    attributes: {
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
    },
    body: '<path d="M1 1h2"/>',
  };
  const style = { size: 32, stroke: 1.5, color: '#845acf' };
  it('uses the specific entry point and matching Angular selector', () => {
    const code = snippet(icon, art, style);
    expect(code).toContain(
      "import { SiHeartIcon } from '@semantic-icons/tabler-icons/outline'",
    );
    expect(code).toContain('imports: [SiHeartIcon]');
    expect(code).toContain(markup(icon, art, style));
    expect(code).toContain(
      'siHeartIcon width="32" height="32" color="#845acf" stroke-width="1.5"',
    );
  });
  it('uses the selected size, stroke and color without changing the source', () => {
    const xml = new DOMParser().parseFromString(
      svg(art, style),
      'image/svg+xml',
    );
    const root = xml.documentElement;
    expect(root.namespaceURI).toBe('http://www.w3.org/2000/svg');
    expect(root.getAttribute('stroke-width')).toBe('1.5');
    expect(root.getAttribute('width')).toBe('32');
    expect(root.getAttribute('color')).toBe('#845acf');
    expect(root.querySelector('path')).toBeTruthy();
    expect(art.attributes['stroke-width']).toBe('2');
  });
  it('preserves original brand fills until the user picks a color', () => {
    const brand = { ...art, attributes: { fill: '#181717' } };
    expect(svg(brand, { size: 24, color: '' })).toContain('fill="#181717"');
    expect(svg(brand, style)).toContain('fill="#845acf"');
    expect(markup(icon, brand, style)).not.toContain('stroke-width');
  });
});
