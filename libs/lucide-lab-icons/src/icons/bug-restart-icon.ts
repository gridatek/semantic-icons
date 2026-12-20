import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBugRestartIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path d="M12 12v4h4" />
    <svg:path
      d="M13 20a5 5 0 009-3 4.5 4.5 0 00-4.5-4.5 4.82 4.82 0 00-3.41 1.41L12 16"
    />
    <svg:path d="M14.12 3.88 16 2" />
    <svg:path d="M21 5a4 4 0 01-2.25 3.592" />
    <svg:path
      d="M3 5a4 4 0 003.55 3.97A4 4 0 006 11v3a6 6 0 00.81 3A4 4 0 003 21"
    />
    <svg:path d="M6 13H2" />
    <svg:path d="M6.55 8.97A4 4 0 0110 7h4a4 4 0 013.131 1.508" />
    <svg:path d="m8 2 1.88 1.88" />
    <svg:path d="M9 19.197A6 6 0 016.81 17" />
    <svg:path d="M9 7.13V6a3 3 0 016 0v1.13" />
  `,
  host: {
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
    'data-slot': 'icon',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiBugRestartIcon {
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
