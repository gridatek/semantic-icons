import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siVaultIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 6a4 4 0 0 1 4 -4h12a4 4 0 0 1 4 4v12a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-12zm6.554 3.968a3.993 3.993 0 0 0 0 4.064l-1.261 1.261a1 1 0 0 0 1.414 1.414l1.261 -1.261a3.993 3.993 0 0 0 4.064 0l1.261 1.261a1 1 0 0 0 1.414 -1.414l-1.261 -1.261a3.993 3.993 0 0 0 0 -4.064l1.261 -1.261a1 1 0 0 0 -1.414 -1.414l-1.261 1.261a3.993 3.993 0 0 0 -4.064 0l-1.261 -1.261a1 1 0 0 0 -1.414 1.414l1.261 1.261z"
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
export class SiVaultIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
