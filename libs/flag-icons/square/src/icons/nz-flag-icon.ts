import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siNzFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#012169" fill-rule="evenodd" d="M0 0h512v512H0z" />
    <svg:path fill="#fff" d="m384 122 16.5 50.8-43.2-31.5h53.4l-43.2 31.5z" />
    <svg:path fill="#cc142b" d="m384 131.4 11 33.6-28.7-20.7h35.4L373 165z" />
    <svg:path fill="#fff" d="m454 185.8 14.7 45.3-38.5-28h47.6l-38.5 28z" />
    <svg:path fill="#cc142b" d="m454 195.4 9 28-23.7-17.3h29.4l-23.8 17.3z" />
    <svg:path fill="#fff" d="m302.4 204 16.5 50.9-43.3-31.4h53.5l-43.2 31.4z" />
    <svg:path
      fill="#cc142b"
      d="m302.4 213.6 10.9 33.6-28.6-20.8H320l-28.6 20.8z"
    />
    <svg:path fill="#fff" d="m384 330.8 18.3 56.4-48-34.9h59.4l-48 35z" />
    <svg:path
      fill="#cc142b"
      d="m384 340.3 12.7 39.2-33.3-24.2h41.2l-33.3 24.2z"
    />
    <svg:path fill="#012169" d="M0 0h256v256H0z" />
    <svg:path
      fill="#fff"
      d="M0 0h36.2L256 219.8V256h-36.2L0 36.2Zm219.8 0H256v36.2L36.2 256H0v-36.2Z"
    />
    <svg:path
      fill="#c8102e"
      d="M152.1 128 256 231.9V256L128 128ZM128 152.1 24.1 256H0l128-128ZM0 0l128 128h-24.1L0 24.1Zm231.9 0H256L128 128v-24.1Z"
    />
    <svg:path fill="#fff" d="M85.3 0v256h85.3V0zM0 85.3v85.3h256V85.3z" />
    <svg:path fill="#c8102e" d="M102.4 0v256h51.2V0zM0 102.4v51.2h256v-51.2z" />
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
export class SiNzFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
