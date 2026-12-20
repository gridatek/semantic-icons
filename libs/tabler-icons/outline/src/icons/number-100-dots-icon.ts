import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siNumber100DotsIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path d="M3.5 4.5l1.5 -1.5v7" />
    <svg:path d="M8.5 5v3a2 2 0 1 0 4 0v-3a2 2 0 1 0 -4 0" />
    <svg:path d="M16.5 5v3a2 2 0 1 0 4 0v-3a2 2 0 1 0 -4 0" />
    <svg:path d="M3 14v.01" />
    <svg:path d="M6.6 14v.01" />
    <svg:path d="M10.2 14v.01" />
    <svg:path d="M13.8 14v.01" />
    <svg:path d="M17.4 14v.01" />
    <svg:path d="M21 14v.01" />
    <svg:path d="M3 17.5v.01" />
    <svg:path d="M6.6 17.5v.01" />
    <svg:path d="M10.2 17.5v.01" />
    <svg:path d="M13.8 17.5v.01" />
    <svg:path d="M17.4 17.5v.01" />
    <svg:path d="M21 17.5v.01" />
    <svg:path d="M3 21v.01" />
    <svg:path d="M6.6 21v.01" />
    <svg:path d="M10.2 21v.01" />
    <svg:path d="M13.8 21v.01" />
    <svg:path d="M17.4 21v.01" />
    <svg:path d="M21 21v.01" />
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
export class SiNumber100DotsIcon {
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
