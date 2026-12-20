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
    <svg:defs>
      <svg:g id="nz-b">
        <svg:g id="nz-a">
          <svg:path d="M0-.3v.5l1-.5z" />
          <svg:path d="M.2.3 0-.1l1-.2z" />
        </svg:g>
        <svg:use xlink:href="#nz-a" transform="scale(-1 1)" />
        <svg:use xlink:href="#nz-a" transform="rotate(72 0 0)" />
        <svg:use xlink:href="#nz-a" transform="rotate(-72 0 0)" />
        <svg:use xlink:href="#nz-a" transform="rotate(108)scale(1 -1)" />
      </svg:g>
    </svg:defs>
    <svg:path fill="#012169" fill-rule="evenodd" d="M0 0h640v480H0z" />
    <svg:g transform="translate(-111 36.1)scale(.66825)">
      <svg:use
        xlink:href="#nz-b"
        width="100%"
        height="100%"
        fill="#fff"
        transform="translate(900 120)scale(45.4)"
      />
      <svg:use
        xlink:href="#nz-b"
        width="100%"
        height="100%"
        fill="#cc142b"
        transform="matrix(30 0 0 30 900 120)"
      />
    </svg:g>
    <svg:g transform="rotate(82 525.2 114.6)scale(.66825)">
      <svg:use
        xlink:href="#nz-b"
        width="100%"
        height="100%"
        fill="#fff"
        transform="rotate(-82 519 -457.7)scale(40.4)"
      />
      <svg:use
        xlink:href="#nz-b"
        width="100%"
        height="100%"
        fill="#cc142b"
        transform="rotate(-82 519 -457.7)scale(25)"
      />
    </svg:g>
    <svg:g transform="rotate(82 525.2 114.6)scale(.66825)">
      <svg:use
        xlink:href="#nz-b"
        width="100%"
        height="100%"
        fill="#fff"
        transform="rotate(-82 668.6 -327.7)scale(45.4)"
      />
      <svg:use
        xlink:href="#nz-b"
        width="100%"
        height="100%"
        fill="#cc142b"
        transform="rotate(-82 668.6 -327.7)scale(30)"
      />
    </svg:g>
    <svg:g transform="translate(-111 36.1)scale(.66825)">
      <svg:use
        xlink:href="#nz-b"
        width="100%"
        height="100%"
        fill="#fff"
        transform="translate(900 480)scale(50.4)"
      />
      <svg:use
        xlink:href="#nz-b"
        width="100%"
        height="100%"
        fill="#cc142b"
        transform="matrix(35 0 0 35 900 480)"
      />
    </svg:g>
    <svg:path fill="#012169" d="M0 0h320v240H0z" />
    <svg:path
      fill="#fff"
      d="M0 0h40l280 210v30h-40L0 30Zm280 0h40v30L40 240H0v-30Z"
    />
    <svg:path
      fill="#c8102e"
      d="M186.7 120 320 220v20L160 120ZM160 140 26.7 240H0l160-120ZM0 0l160 120h-26.7L0 20Zm293.3 0H320L160 120v-20Z"
    />
    <svg:path fill="#fff" d="M120 0v240h80V0zM0 80v80h320V80z" />
    <svg:path fill="#c8102e" d="M136 0v240h48V0zM0 96v48h320V96z" />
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

  readonly viewBox = input<string>('0 0 640 480');
}
