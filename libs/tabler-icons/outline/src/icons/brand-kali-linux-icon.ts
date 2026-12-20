import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBrandKaliLinuxIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M3.5 4.9c3 -.85 6 -.1 8 .55c.45 .15 .75 .8 .875 1.3l.875 3.5"
    />
    <svg:path d="M3 8.75c3.2 -1 6.5 -1.25 9.75 -.5" />
    <svg:path d="M4.5 12.75c2.8 -2 5.5 -3.3 8.5 -3.5" />
    <svg:path
      d="M13.25 10.25c1.4 -.3 2.8 -.3 4.25 .25c.5 .19 1 .475 1.5 .85c.33 .25 .67 .55 1 .9h-.5"
    />
    <svg:path d="M17.5 10.5l-1 -2.25l2.5 3.1" />
    <svg:path
      d="M13.25 10.25c-.9 .5 -1.3 1.3 -1.3 2.2c0 1.4 1.2 2.3 2.8 2.35c.8 .02 1.4 -.02 2 .05c2.6 .3 4.2 1.45 4.2 3.25"
    />
    <svg:path d="M14.75 14.8c1.4 .05 2.3 .7 2.7 1.9c.3 .9 .35 1.9 .35 3.15" />
  `,
  host: {
    role: 'img',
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
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiBrandKaliLinuxIcon {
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
