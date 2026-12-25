import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siKnFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#009739" d="M0 0h512L0 512z" />
    <svg:path fill="#c8102e" d="M512 0v512H0z" />
    <svg:path fill="#ffcd00" d="M0 512V360L360 0h152v152L152 512z" />
    <svg:path fill="#000001" d="M0 512V403.4L403.4 0H512v108.6L108.6 512z" />
    <svg:path
      fill="#fff"
      d="m111.7 308.6 121.5 62-134.7 21.2 96.4-96.4-21.3 134.7zm196.9-196.9 121.5 61.9-134.7 21.3 96.4-96.4-21.3 134.7z"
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
export class SiKnFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
