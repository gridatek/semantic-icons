import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siJoFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#000001" d="M0 0h512v512H0z" />
    <svg:path fill="#fff" d="M0 170.7h512V512H0z" />
    <svg:path fill="#007a3d" d="M0 341.3h512V512H0z" />
    <svg:path fill="#ce1126" d="m0 0 384 256L0 512z" />
    <svg:path
      fill="#fff"
      fill-rule="evenodd"
      d="m121.2 289 5.6-24.9h-25.5l23-11-15.9-19.9 23 11 5.6-24.8 5.7 24.9 23-11.1-16 19.9 23 11h-25.5l5.7 24.9-15.9-20z"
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
export class SiJoFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
