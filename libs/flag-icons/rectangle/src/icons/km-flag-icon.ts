import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siKmFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#ffd100" d="M0 0h640v480H0z" />
    <svg:path fill="#fff" d="M0 120h640v360H0z" />
    <svg:path fill="#ef3340" d="M0 240h640v240H0z" />
    <svg:path fill="#003da5" d="M0 360h640v120H0z" />
    <svg:path fill="#009639" d="m0 0 400 240L0 480z" />
    <svg:path
      fill="#fff"
      d="M167 130.8a110 110 0 0 0 0 218.4 113.3 113.3 0 1 1 0-218.4"
    />
    <svg:path
      fill="#fff"
      d="m167 143.3 13.6 42.2-35.9-26h44.4l-35.9 26zm0 50 13.6 42.2-35.9-26h44.4l-35.9 26zm0 50 13.6 42.2-35.9-26h44.4l-35.9 26zm0 50 13.6 42.2-35.9-26h44.4l-35.9 26z"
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
export class SiKmFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
