import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siDeviceAirpodsCaseIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 8a5 5 0 0 1 5 -5h10a5 5 0 0 1 5 5v1h-20v-1zm20 3v5a5 5 0 0 1 -5 5h-10a5 5 0 0 1 -5 -5v-5h4v.5a2.5 2.5 0 0 0 2.5 2.5h7a2.5 2.5 0 0 0 2.5 -2.5v-.5h4zm-14 0h8v.5a.5 .5 0 0 1 -.5 .5h-7a.5 .5 0 0 1 -.5 -.5v-.5z"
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
export class SiDeviceAirpodsCaseIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
