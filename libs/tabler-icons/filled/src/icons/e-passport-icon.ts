import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siEPassportIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M8.13 13c.22 .86 .72 1.623 1.42 2.167c.7 .544 1.56 .84 2.45 .84c.89 0 1.75 -.296 2.45 -.84c.7 -.544 1.2 -1.307 1.42 -2.167h7.13v4c0 .796 -.32 1.558 -.88 2.121c-.56 .563 -1.32 .879 -2.12 .879h-16c-.8 0 -1.56 -.316 -2.12 -.879c-.56 -.563 -.88 -1.325 -.88 -2.121v-4h7.13z"
    />
    <svg:path
      d="M12 10c1.1 0 2 .895 2 2c0 1.105 -.9 2 -2 2c-1.1 0 -2 -.895 -2 -2c0 -1.105 .9 -2 2 -2z"
    />
    <svg:path
      d="M20 4c.8 0 1.56 .316 2.12 .879c.56 .563 .88 1.325 .88 2.121v4h-7.13c-.22 -.86 -.72 -1.623 -1.42 -2.167c-.7 -.544 -1.56 -.84 -2.45 -.84c-.89 0 -1.75 .296 -2.45 .84c-.7 .544 -1.2 1.307 -1.42 2.167h-7.13v-4c0 -.796 .32 -1.558 .88 -2.121c.56 -.563 1.32 -.879 2.12 -.879h16z"
    />
  `,
  host: {
    role: 'img',
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.width]': 'width()',
    '[attr.height]': 'height()',
    '[attr.viewBox]': 'viewBox()',
    '[attr.fill]': 'fill()',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiEPassportIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
