import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBaFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#009" d="M0 0h640v480H0z" />
    <svg:path fill="#fc0" d="M81.6 0h480v480z" />
    <svg:path
      fill="#fff"
      d="M-4.8-51 22 31.5l-70.2-51h86.8l-70.2 51zm60 60L82 91.5l-70.2-51h86.8l-70.2 51zm60 60 26.8 82.5-70.2-51h86.8l-70.2 51zm60 60 26.8 82.5-70.2-51h86.8l-70.2 51zm60 60 26.8 82.5-70.2-51h86.8l-70.2 51zm60 60 26.8 82.5-70.2-51h86.8l-70.2 51zm60 60 26.8 82.5-70.2-51h86.8l-70.2 51zm60 60 26.8 82.5-70.2-51h86.8l-70.2 51zm60 60 26.8 82.5-70.2-51h86.8l-70.2 51z"
    />
  `,
  host: {
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.viewBox]': 'viewBox()',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiBaFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
