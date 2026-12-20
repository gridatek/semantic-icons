import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siKpFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#034da2" d="M0 0h512v512H0z" />
    <svg:path fill="#fff" d="M0 85.3h512v341.3H0z" />
    <svg:path fill="#ec1d25" d="M0 99.6h512v312.9H0z" />
    <svg:circle cx="227.6" cy="256" r="113.8" fill="#fff" />
    <svg:path
      fill="#ec1d25"
      d="m227.6 145.7 24.7 76.2h80.1L267.6 269l24.8 76.2-64.8-47.1-64.9 47.1 24.8-76.2-64.8-47.1h80.1z"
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
export class SiKpFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
