import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siAzFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#00b9e4" d="M0 0h640v480H0z" />
    <svg:path fill="#ed2939" d="M0 160h640v320H0z" />
    <svg:path fill="#3f9c35" d="M0 320h640v160H0z" />
    <svg:circle cx="296" cy="240" r="72" fill="#fff" />
    <svg:circle cx="312" cy="240" r="60" fill="#ed2939" />
    <svg:path
      fill="#fff"
      d="m376 200 8.7 18.9 19.6-7.2-7.2 19.6L416 240l-18.9 8.7 7.2 19.6-19.6-7.2L376 280l-8.7-18.9-19.6 7.2 7.2-19.6L336 240l18.9-8.7-7.2-19.6 19.6 7.2z"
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
export class SiAzFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
