import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siPackageIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M12.49 2.128l3.51 1.975l-8 4.5l-4 -2.25l7.51 -4.225a1 1 0 0 1 .98 0zm5.55 3.122l1.96 1.103l-8 4.5l-1.96 -1.103l8 -4.5zm-7.04 7.335v9l-7.49 -4.213a1 1 0 0 1 -.51 -.872v-8.415l4.492 2.527a1 1 0 0 0 .033 .018l3.475 1.955zm2 0l8 -4.5v8.415a1 1 0 0 1 -.51 .872l-7.49 4.213v-9z"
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
export class SiPackageIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
