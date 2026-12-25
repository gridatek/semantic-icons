import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCfFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#003082" d="M0 0h640v480H0z" />
    <svg:path fill="#fff" d="M0 120h640v360H0z" />
    <svg:path fill="#289728" d="M0 240h640v240H0z" />
    <svg:path fill="#ffce00" d="M0 360h640v120H0z" />
    <svg:path fill="#d21034" d="M266.7 0h106.6v480H266.7z" />
    <svg:path
      fill="#ffce00"
      d="m106.7 11.2 30.7 94.5-80.5-58.4h99.5l-80.5 58.4z"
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
export class SiCfFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
