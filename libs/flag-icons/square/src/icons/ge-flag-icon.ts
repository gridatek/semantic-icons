import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siGeFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#fff" d="M0 0h512v512H0z" />
    <svg:path fill="red" d="M205 0h102v512H205z" />
    <svg:path
      fill="red"
      d="M0 205h512v102H0zM84.4 50a138 138 0 0 0 36 0 266 266 0 0 0 0 104.8 138 138 0 0 0-36 0 266 266 0 0 0 0-104.8m70.4 34.4a138 138 0 0 0 0 36 266 266 0 0 0-104.8 0 138 138 0 0 0 0-36 266 266 0 0 0 104.8 0M84.4 357.2a138 138 0 0 0 36 0 266 266 0 0 0 0 104.8 138 138 0 0 0-36 0 266 266 0 0 0 0-104.8m70.4 34.4a138 138 0 0 0 0 36 266 266 0 0 0-104.8 0 138 138 0 0 0 0-36 266 266 0 0 0 104.8 0M391.6 50a138 138 0 0 0 36 0 266 266 0 0 0 0 104.8 138 138 0 0 0-36 0 266 266 0 0 0 0-104.8M462 84.4a138 138 0 0 0 0 36 266 266 0 0 0-104.8 0 138 138 0 0 0 0-36 266 266 0 0 0 104.8 0m-70.4 272.8a138 138 0 0 0 36 0 266 266 0 0 0 0 104.8 138 138 0 0 0-36 0 266 266 0 0 0 0-104.8m70.4 34.4a138 138 0 0 0 0 36 266 266 0 0 0-104.8 0 138 138 0 0 0 0-36 266 266 0 0 0 104.8 0"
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
export class SiGeFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
