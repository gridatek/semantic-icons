import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siRoadSignIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M14.153 1.893l7.955 7.954a3.045 3.045 0 0 1 0 4.306l-7.955 7.955a3.045 3.045 0 0 1 -4.306 0l-7.955 -7.955a3.045 3.045 0 0 1 0 -4.306l7.955 -7.955a3.045 3.045 0 0 1 4.306 .001zm-6.153 10.107v2a1 1 0 0 0 2 0v-2h2.586l-.293 .293a1 1 0 0 0 1.414 1.414l1.997 -1.997a1.006 1.006 0 0 0 .031 -.032a.997 .997 0 0 0 0 -1.356a1.006 1.006 0 0 0 -.031 -.032l-1.997 -1.997a1 1 0 0 0 -1.414 1.414l.293 .293h-2.586c-.583 0 -1.074 .22 -1.426 .571c-.352 .351 -.574 .842 -.574 1.429z"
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
export class SiRoadSignIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
