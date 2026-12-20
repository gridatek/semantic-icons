import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siPt30FlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#263e78" d="M0 0h640v480H0z" />
    <svg:path fill="gold" d="M213.3 0h213.4v480H213.3z" />
    <svg:path
      fill="#da291c"
      d="m320 192 48-48h-96m0 192h96l-48-48m48-48 48 48v-96m-192 0v96l48-48m-24 24h144v-48H248m48-48v144h48V168"
    />
    <svg:path stroke="#fff" stroke-width="16" d="M320 168v144m72-72H248" />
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
export class SiPt30FlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
