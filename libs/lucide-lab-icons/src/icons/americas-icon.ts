import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siAmericasIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path
      d="M10.75 2A1.25 1.25 0 0112 3.25a1.25 1.25 0 001.25 1.25H16a2 2 0 012 2V8a2 2 0 01-2 2h-2.896a1 1 0 000 .5h3.285A1.61 1.61 0 0118 12.11v.14A1.75 1.75 0 0019.75 14H20a2 2 0 012 2v1a2 2 0 01-2 2h-.5a1.5 1.5 0 00-1.5 1.5 1.5 1.5 0 01-1.5 1.5H16a2 2 0 01-2-2 2 2 0 00-2-2 2 2 0 01-2-2v-2.5a2 2 0 00-2-2 1 1 0 01-1-1V10a1 1 0 00-1-1 1 1 0 01-1-1v-.5A1.5 1.5 0 003.5 6 1.5 1.5 0 012 4.5V4a2 2 0 012-2z"
    />
  `,
  host: {
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.width]': 'width()',
    '[attr.height]': 'height()',
    '[attr.viewBox]': 'viewBox()',
    '[attr.fill]': 'fill()',
    '[attr.stroke]': 'stroke()',
    '[attr.stroke-width]': 'strokeWidth()',
    '[attr.stroke-linecap]': 'strokeLinecap()',
    '[attr.stroke-linejoin]': 'strokeLinejoin()',
    'data-slot': 'icon',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiAmericasIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('none');

  readonly stroke = input<string>('currentColor');

  readonly strokeWidth = input<string | number>('2', {
    alias: 'stroke-width',
  });

  readonly strokeLinecap = input<string>('round', {
    alias: 'stroke-linecap',
  });

  readonly strokeLinejoin = input<string>('round', {
    alias: 'stroke-linejoin',
  });
}
