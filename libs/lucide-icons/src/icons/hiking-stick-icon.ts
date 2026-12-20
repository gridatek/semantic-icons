import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siHikingStickIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path d="M13.5 10.5 2 22" />
    <svg:path
      d="M16.352 11.648a1.205 1.205 0 0 1-1.704 0l-2.296-2.296a1.205 1.205 0 0 1 0-1.704l.72-.72a2 2 0 0 1 1.022-.546l.599-.12a2 2 0 0 0 1.569-1.57l.12-.598a2 2 0 0 1 .546-1.022l.72-.72a1.205 1.205 0 0 1 1.704 0l2.296 2.296a1.205 1.205 0 0 1 0 1.704l-6.02 6.02a1 1 0 1 0 3 3l.201-.201A7.4 7.4 0 0 0 21 9.93V7"
    />
    <svg:path d="m6 21-3-3" />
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
export class SiHikingStickIcon {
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
