import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMapRouteIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2.553 6.106l6 -3a1 1 0 0 1 .894 0l5.553 2.776l5.553 -2.776a1 1 0 0 1 1.447 .894v13a1 1 0 0 1 -.553 .894l-6 3a1 1 0 0 1 -.894 0l-5.553 -2.776l-5.553 2.776a1 1 0 0 1 -1.447 -.894v-13a1 1 0 0 1 .553 -.894zm6.447 4.894a1 1 0 1 0 0 2a1 1 0 1 0 0 -2m-3 1a1 1 0 1 0 0 2a1 1 0 1 0 0 -2m6.293 -.293l1.293 1.293l-1.293 1.293a1 1 0 0 0 1.414 1.414l1.293 -1.293l1.293 1.293a1 1 0 0 0 1.414 -1.414l-1.293 -1.293l1.293 -1.293a1 1 0 0 0 -1.414 -1.414l-1.293 1.293l-1.293 -1.293a1 1 0 0 0 -1.414 1.414z"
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
export class SiMapRouteIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
