import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCvFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#081873" d="M0 0h640v480H0z" />
    <svg:path fill="#fff" d="M0 240h640v240H0z" />
    <svg:path fill="#de3929" d="M0 280h640v200H0z" />
    <svg:path fill="#fff" d="M0 320h640v160H0z" />
    <svg:path fill="#081873" d="M0 360h640v120H0z" />
    <svg:path
      fill="#ffce08"
      d="m240 157.9 13 40-34-24.7h42l-34 24.7zm70.5 22.9 13 40-34-24.7h42l-34 24.7zm43.6 60 13 40-34-24.7h42l-34 24.7zm0 74.2 13 40-34-24.7h42l-34 24.7zm-43.6 60 13 40-34-24.7h42l-34 24.7zM240 397.9l13 40-34-24.7h42l-34 24.7zM169.5 375l13 40-34-24.7h42l-34 24.7zm-43.6-60 13 40-34-24.7h42l-34 24.7zm0-74.2 13 40-34-24.7h42l-34 24.7zm43.6-60 13 40-34-24.7h42l-34 24.7z"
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
export class SiCvFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
