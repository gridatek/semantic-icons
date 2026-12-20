import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBrainAiIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path d="M8.5 13c.907 0 1.733 .345 2.355 .911" />
    <svg:path
      d="M10 20.663c-.455 .216 -.963 .337 -1.5 .337c-1.933 0 -3.5 -1.567 -3.5 -3.5v-1.8"
    />
    <svg:path d="M20.67 11.013c-.559 -1.19 -1.768 -2.013 -3.17 -2.013h-.5" />
    <svg:path d="M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0" />
    <svg:path d="M6.5 16a3.5 3.5 0 0 1 0 -7h.5" />
    <svg:path
      d="M5 9.3v-2.8c0 -1.933 1.567 -3.5 3.5 -3.5c1.933 0 3.5 1.567 3.5 3.5v6.028"
    />
    <svg:path d="M14 21v-4a2 2 0 1 1 4 0v4" />
    <svg:path d="M14 19h4" />
    <svg:path d="M21 15v6" />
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
export class SiBrainAiIcon {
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
