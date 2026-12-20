import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siViewfinderIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M11 21.951c-4.724 -.469 -8.482 -4.226 -8.951 -8.951h4.951a1 1 0 0 0 0 -2h-4.951c.469 -4.724 4.226 -8.482 8.951 -8.951v4.951a1 1 0 0 0 2 0v-4.951c4.724 .469 8.482 4.226 8.951 8.951h-3.951a1 1 0 0 0 0 2h3.951c-.469 4.724 -4.226 8.482 -8.951 8.951v-3.951a1 1 0 0 0 -2 0v3.951zm1 -10.951a1 1 0 1 0 0 2a1 1 0 1 0 0 -2"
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
export class SiViewfinderIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
