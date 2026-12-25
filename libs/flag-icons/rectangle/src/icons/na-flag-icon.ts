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
    <svg:path fill="#002f6c" d="M0 0h640L0 480z" />
    <svg:path fill="#009a44" d="M640 0v480H0z" />
    <svg:path fill="#fff" d="M0 480V380L506.7 0H640v100L133.3 480z" />
    <svg:path fill="#c8102e" d="M0 480v-75L540 0h100v75L100 480z" />
    <svg:g transform="matrix(8 0 0 8 -16 0)">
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

  readonly viewBox = input<string>('0 0 640 480');
}
