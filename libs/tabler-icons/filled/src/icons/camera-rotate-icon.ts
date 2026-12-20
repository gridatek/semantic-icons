import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCameraRotateIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M5 6h1a1 1 0 0 0 1 -1a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2a1 1 0 0 0 1 1h1a3 3 0 0 1 3 3v9a3 3 0 0 1 -3 3h-14a3 3 0 0 1 -3 -3v-9a3 3 0 0 1 3 -3zm8.75 7.969a2 2 0 0 1 -2.253 .967a1 1 0 0 0 -.504 1.936a4 4 0 0 0 4.136 -1.38a1.001 1.001 0 0 0 1.871 -.492v-2a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -.25 1.969zm-3.5 -1.938a2 2 0 0 1 2.25 -.968a1 1 0 0 0 .5 -1.936a4 4 0 0 0 -4.129 1.381a1.001 1.001 0 0 0 -1.871 .492v2a1 1 0 0 0 1 1h2a1 1 0 0 0 .25 -1.969z"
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
export class SiCameraRotateIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
