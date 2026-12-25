import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siNaFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#002f6c" d="M0 0h512L0 512z" />
    <svg:path fill="#009a44" d="M512 0v512H0z" />
    <svg:path fill="#fff" d="M0 512V391.3L391.3 0H512v120.7L120.7 512z" />
    <svg:path fill="#c8102e" d="M0 512v-90.5L421.5 0H512v90.5L90.5 512z" />
    <svg:g transform="translate(-39 -24.8)scale(8.53333)">
      <svg:path
        fill="#ffcd00"
        d="m18 6.3 1.6 4.2L23 7.7l-.8 4.4 4.5-.8-2.9 3.5 4.2 1.5-4.2 1.6 2.9 3.4-4.5-.7.8 4.4-3.4-2.9-1.6 4.2-1.6-4.2L13 25l.8-4.4-4.5.7 2.9-3.4L8 16.3l4.2-1.5-2.9-3.5 4.5.8-.8-4.4 3.4 2.8z"
      />
      <svg:circle cx="18" cy="16.3" r="5.5" fill="none" stroke="#002f6c" />
    </svg:g>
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
export class SiNaFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
