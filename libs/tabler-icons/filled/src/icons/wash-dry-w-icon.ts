import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siWashDryWIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path
      d="M2 12a10 10 0 1 1 20 0a10 10 0 1 1 -20 0m6.983 -4.184a1 1 0 0 0 -1.966 .368l1.5 8a1 1 0 0 0 .983 .816h1a1 1 0 0 0 .97 -.757l.53 -2.12l.53 2.12a1 1 0 0 0 .97 .757h1a1 1 0 0 0 .983 -.816l1.5 -8a1 1 0 0 0 -1.966 -.368l-1.085 5.788l-.962 -3.846a1 1 0 0 0 -1.94 0l-.962 3.846l-1.085 -5.788z"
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
export class SiWashDryWIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('currentColor');
}
