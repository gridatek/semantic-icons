import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siDaffodilIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path
      d="M8.5 6.5A7 7 0 0 1 12 2a7 7 0 0 1 3.5 4.5 7 7 0 0 1 5 .5 7 7 0 0 1-1.5 5 7 7 0 0 1 1.5 5 7 7 0 0 1-5 .5A7 7 0 0 1 12 22a7 7 0 0 1-3.5-4.5 7 7 0 0 1-5-.5A7 7 0 0 1 5 12a7 7 0 0 1-1.5-5 7 7 0 0 1 5-.5"
    />
    <svg:path
      d="M12 8.5a3.23 3.23 0 0 0 3 2 2.32 2.32 0 0 0 0 3 3.23 3.23 0 0 0-3 2 3.23 3.23 0 0 0-3-2 2.32 2.32 0 0 0 0-3 3.23 3.23 0 0 0 3-2"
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
export class SiDaffodilIcon {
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
