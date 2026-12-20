import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBrandHuggingFaceIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path d="M5.87 16.14a8 8 0 1 1 12.26 0" />
    <svg:path d="M9 9.5a1 1 0 0 1 2 0" />
    <svg:path d="M13 9.5a1 1 0 0 1 2 0" />
    <svg:path d="M9.5 12.5a2.5 2.5 0 0 0 5 0h-5" />
    <svg:path
      d="M7.16 15.19c.66 .57 1.15 1.48 1.64 2.46c.66 1.31 .25 2.46 -.99 2.87c-1.31 .41 -2.95 .25 -4.1 -.41c-.57 -.33 -.49 -.9 .17 -.99c-.74 -.33 -.9 -.98 -.25 -1.14c-.66 -.49 -.49 -1.15 .25 -1.07l1.64 .74c.16 -.82 .57 -1.8 .98 -2.3c.16 -.25 .49 -.33 .66 -.16"
    />
    <svg:path
      d="M16.84 15.19c-.66 .57 -1.15 1.48 -1.64 2.46c-.66 1.31 -.25 2.46 .99 2.87c1.31 .41 2.95 .25 4.1 -.41c.57 -.33 .49 -.9 -.17 -.99c.74 -.33 .9 -.98 .25 -1.14c.66 -.49 .49 -1.15 -.25 -1.07l-1.64 .74c-.16 -.82 -.57 -1.8 -.98 -2.3c-.16 -.25 -.49 -.33 -.66 -.16"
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
    '[attr.stroke]': 'stroke()',
    '[attr.stroke-width]': 'strokeWidth()',
    '[attr.stroke-linecap]': 'strokeLinecap()',
    '[attr.stroke-linejoin]': 'strokeLinejoin()',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiBrandHuggingFaceIcon {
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
