import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBrandDeepseekIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M11.8 5.2c1.9 .8 3.6 2.3 5 4.4c1 .9 1.7 2.4 1.7 4c0 1.7 -1.3 3.2 -3.5 4.2c-1.6 1 -3.5 1.5 -5.5 1.4c-3.8 -.2 -6.6 -3.4 -6.5 -7.2c0 -2.3 1 -4.3 2.6 -5.6c1.8 -1.4 4 -1.9 6.2 -1.2"
    />
    <svg:path
      d="M16.8 9.6c-.9 -1.3 -1.2 -3 -.8 -4.8c.9 .6 1.7 1.5 2.1 2.6c.9 -.9 2.1 -1.4 3.4 -1.4c-.4 2 -2.3 3.5 -4.7 3.6"
    />
    <svg:path d="M3.1 11c3.6 0 6.2 1.6 8 4.2c1 1.5 2.3 2.4 3.9 2.6" />
    <svg:path d="M12.8 11.6h.01" />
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
export class SiBrandDeepseekIcon {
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
