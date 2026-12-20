import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siPhotoCircleIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M20.634 17.048a10.009 10.009 0 0 1 -17.268 0l5.327 -5.327c.253 -.243 .524 -.39 .807 -.391c.282 0 .554 .147 .807 .391l4.986 4.986a1 1 0 0 0 1.414 -1.414l-1.293 -1.293l.279 -.279c.253 -.243 .524 -.39 .807 -.391c.282 0 .554 .147 .807 .391l3.327 3.327zm-6.634 -4.462l-2.307 -2.307c-.675 -.65 -1.44 -.949 -2.193 -.949c-.754 0 -1.518 .3 -2.193 .949l-4.818 4.818a10.008 10.008 0 0 1 -.489 -3.097a10 10 0 0 1 20 0a10.008 10.008 0 0 1 -.489 3.097l-2.818 -2.818c-.675 -.65 -1.44 -.949 -2.193 -.949c-.754 0 -1.518 .3 -2.193 .949l-.307 .307zm1 -5.586a1 1 0 1 0 0 2a1 1 0 1 0 0 -2"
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
export class SiPhotoCircleIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
