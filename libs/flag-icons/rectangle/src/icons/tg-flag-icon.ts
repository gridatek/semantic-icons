import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTgFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#ffce00" d="M0 0h640v480H0z" />
    <svg:path
      fill="#006a4e"
      d="M0 0h640v96H0zm0 192h640v96H287v-18H0zm0 192h640v96H0z"
    />
    <svg:path fill="#d21034" d="M0 0h288v288H0z" />
    <svg:path
      fill="#fff"
      d="m144 52.8 20.5 63h66.2l-53.6 39 20.5 63-53.6-39-53.6 39 20.5-63-53.6-39h66.2z"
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
export class SiTgFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
