import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siEhFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#000001" d="M0 0h640v480H0z" />
    <svg:path fill="#fff" d="M0 160h640v320H0z" />
    <svg:path fill="#007a3d" d="M0 320h640v160H0z" />
    <svg:path fill="#c4111b" d="m0 0 320 240L0 480z" />
    <svg:circle
      cx="352.3"
      cy="255.3"
      r="68.1"
      fill="#c4111b"
      fill-rule="evenodd"
      transform="translate(148.8)scale(.94)"
    />
    <svg:circle
      cx="377.9"
      cy="255.3"
      r="68.1"
      fill="#fff"
      fill-rule="evenodd"
      transform="translate(148.8)scale(.94)"
    />
    <svg:path
      fill="#c4111b"
      fill-rule="evenodd"
      d="m462.8 278.7 27.3-19.4 27 19.7-10-32 27.2-19.6-33.6-.2-10.3-32-10.5 31.9-33.6-.2 27 20-10.4 31.9z"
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
export class SiEhFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
