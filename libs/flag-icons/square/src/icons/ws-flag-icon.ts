import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siWsFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#ce1126" d="M0 0h512v512H0z" />
    <svg:path fill="#002b7f" d="M0 0h256v256H0z" />
    <svg:path
      fill="#fff"
      d="m128 177.7 22 67.6-57.5-41.8h71L106 245.3zm-78.2-103 17.5 54-46-33.4h57l-46.1 33.5zm78.2-64 17.6 54-46-33.4h56.8l-46 33.5zM208 64l16.5 50.7-43.2-31.3h53.4l-43.2 31.3zm-40.9 65.7 11 33.9-28.8-21H185l-28.8 21z"
    />
  `,
  host: {
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.viewBox]': 'viewBox()',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiWsFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
