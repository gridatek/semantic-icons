import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siIqKrFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#fff" d="M0 0h512v512H0z" />
    <svg:path fill="#ed2024" d="M0 0h512v170.7H0z" />
    <svg:path fill="#278e43" d="M0 341.3h512V512H0z" />
    <svg:path
      fill="#febd11"
      d="m256 128 9.6 65 28.3-59.3-10 65 44.6-48.3-28.7 59.1 56.8-33-44.9 48 64.1-14.8-57 32.7 65.6 4.7-64.2 14.4 61.3 23.9-65.6-5.2 51.6 40.9-61.2-24.3 37.3 54.3-51.3-41.2 19.5 62.8-36.8-54.5.2 65.8-19.2-63-19.2 63 .2-65.8-36.8 54.5 19.5-62.8-51.3 41.2 37.3-54.3-61.2 24.3 51.6-40.9-65.6 5.2 61.3-23.9-64.2-14.4 65.7-4.7-57.1-32.7 64 14.8-44.8-48 56.8 33-28.7-59.1 44.6 48.3-10-65 28.3 59.4z"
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
export class SiIqKrFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
