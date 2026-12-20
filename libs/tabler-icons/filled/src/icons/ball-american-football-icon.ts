import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siBallAmericanFootballIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2.035 15c.489 -6.935 6.03 -12.475 12.965 -12.965v.965a6 6 0 0 0 6 6h.965c-.489 6.935 -6.03 12.475 -12.965 12.965v-.965a6 6 0 0 0 -6 -6h-.965zm14.965 -12.917c2.512 .421 4.495 2.404 4.917 4.917h-.917a4 4 0 0 1 -4 -4v-.917zm-10 19.834c-2.513 -.422 -4.495 -2.405 -4.917 -4.917h.917a4 4 0 0 1 4 4v.917zm2.707 -6.21l1.293 -1.293l.293 .293a1 1 0 0 0 1.414 -1.414l-.293 -.293l.586 -.586l.293 .293a1 1 0 0 0 1.414 -1.414l-.293 -.293l1.293 -1.293a1 1 0 0 0 -1.414 -1.414l-1.293 1.293l-.293 -.293a1 1 0 0 0 -1.414 1.414l.293 .293l-.586 .586l-.293 -.293a1 1 0 0 0 -1.414 1.414l.293 .293l-1.293 1.293a1 1 0 0 0 1.414 1.414z"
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
export class SiBallAmericanFootballIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
