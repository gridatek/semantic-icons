import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTaxIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M15.513 22h-7.026a5 5 0 0 1 -4.76 -6.53l1.706 -5.306a6.001 6.001 0 0 1 3.814 -3.856c-.475 -.735 -.889 -1.753 -1.217 -3.065a1 1 0 0 1 .97 -1.243h6a1 1 0 0 1 .97 1.243c-.328 1.312 -.742 2.33 -1.217 3.065a6.001 6.001 0 0 1 3.814 3.856l1.706 5.306a5 5 0 0 1 -4.76 6.53zm-4.013 -10h2.5a1 1 0 0 0 0 -2h-1a1 1 0 0 0 -2 0v.05a2.499 2.499 0 0 0 .5 4.95h1a.5 .5 0 0 1 0 1h-2.5a1 1 0 0 0 0 2h1a1 1 0 0 0 2 0v-.05a2.499 2.499 0 0 0 -.5 -4.95h-1a.5 .5 0 0 1 0 -1z"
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
export class SiTaxIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
