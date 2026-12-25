import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siAeFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#00843d" d="M0 0h640v480H0z" />
    <svg:path fill="#fff" d="M0 160h640v320H0z" />
    <svg:path fill="#000001" d="M0 320h640v160H0z" />
    <svg:path fill="#c8102e" d="M0 0h160v480H0z" />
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
export class SiAeFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
