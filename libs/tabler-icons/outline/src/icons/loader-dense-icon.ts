import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siLoaderDenseIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path d="M12 4.5l0 -2" />
    <svg:path d="M14.87 5.071l.765 -1.848" />
    <svg:path d="M17.303 6.697l1.414 -1.414" />
    <svg:path d="M18.929 9.13l1.848 -.765" />
    <svg:path d="M19.5 12l2 0" />
    <svg:path d="M18.929 14.87l1.848 .765" />
    <svg:path d="M17.303 17.303l1.414 1.414" />
    <svg:path d="M14.87 18.929l.765 1.848" />
    <svg:path d="M12 19.5l0 2" />
    <svg:path d="M9.13 18.929l-.765 1.848" />
    <svg:path d="M6.697 17.303l-1.414 1.414" />
    <svg:path d="M5.071 14.87l-1.848 .765" />
    <svg:path d="M4.5 12l-2 0" />
    <svg:path d="M5.071 9.13l-1.848 -.765" />
    <svg:path d="M6.697 6.697l-1.414 -1.414" />
    <svg:path d="M9.13 5.071l-.765 -1.848" />
  `,
  host: {
    role: 'img',
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.width]': 'width()',
    '[attr.height]': 'height()',
    '[attr.viewBox]': 'viewBox()',
    '[attr.fill]': 'fill()',
    '[attr.stroke]': 'stroke()',
    '[attr.stroke-width]': 'strokeWidth()',
    '[attr.stroke-linecap]': 'strokeLinecap()',
    '[attr.stroke-linejoin]': 'strokeLinejoin()',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiLoaderDenseIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('none');

  readonly stroke = input<string>('currentColor');

  readonly strokeWidth = input<string | number>('2', {
    alias: 'stroke-width',
  });

  readonly strokeLinecap = input<string>('round', {
    alias: 'stroke-linecap',
  });

  readonly strokeLinejoin = input<string>('round', {
    alias: 'stroke-linejoin',
  });
}
