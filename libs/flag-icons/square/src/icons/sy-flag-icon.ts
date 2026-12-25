import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSyFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path d="M0 0h512v512H0Z" />
    <svg:path fill="#fff" d="M0 0h512v341.3H0Z" />
    <svg:path fill="#007a3d" d="M0 0h512v170.7H0Z" />
    <svg:path
      fill="#ce1126"
      d="M94.5 306.9 128 203.7l33.5 103.2-87.7-63.8h108.5m40.2 63.8L256 203.7l33.5 103.2-87.7-63.8h108.5m40.2 63.8L384 203.7l33.5 103.2-87.7-63.8h108.5"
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
export class SiSyFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
