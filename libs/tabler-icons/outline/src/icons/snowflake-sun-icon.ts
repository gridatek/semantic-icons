import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSnowflakeSunIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path d="M12 2v20" />
    <svg:path d="M10 4l2 1" />
    <svg:path d="M10 20l2 -1" />
    <svg:path d="M6.072 17.732l-.134 -2.232l-1.866 -1.232" />
    <svg:path d="M3.34 17l5.629 -3.25v-3.5" />
    <svg:path d="M4.072 9.732l1.866 -1.232l.134 -2.232" />
    <svg:path d="M3.34 7l5.629 3.25l3.031 -1.75" />
    <svg:path d="M8.969 13.75l3.031 1.75" />
    <svg:path d="M12 8a4 4 0 1 1 0 8" />
    <svg:path d="M20 12h1" />
    <svg:path d="M18.4 5.6l-.7 .7" />
    <svg:path d="M17.7 17.7l.7 .7" />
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
export class SiSnowflakeSunIcon {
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
