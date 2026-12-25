import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCmFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#007a5e" d="M0 0h512v512H0z" />
    <svg:path fill="#ce1126" d="M170.7 0H512v512H170.7z" />
    <svg:path
      fill="#fcd116"
      d="M341.3 0H512v512H341.3zM256 188l15.3 47h49.4l-40 29 15.3 47-40-29-40 29 15.3-47-40-29h49.4z"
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
export class SiCmFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
