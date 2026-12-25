import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siMkFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#d20000" d="M0 0h512v512H0z" />
    <svg:path fill="#ffe600" d="M0 0h98.5l192 298.7z" />
    <svg:path fill="#ffe600" d="M512 0h-98.4l-192 298.7z" />
    <svg:path fill="#ffe600" d="M0 512h98.5l192-298.7z" />
    <svg:path fill="#ffe600" d="M512 512h-98.4l-192-298.7z" />
    <svg:path
      fill="#ffe600"
      d="m0 204.8 512 102.4V204.8L0 307.2zM204.8 0h102.4L256 201.1zm0 512h102.4L256 310.9z"
    />
    <svg:circle
      cx="256"
      cy="256"
      r="82.3"
      fill="#ffe600"
      stroke="#d20000"
      stroke-width="18.3"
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
export class SiMkFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
