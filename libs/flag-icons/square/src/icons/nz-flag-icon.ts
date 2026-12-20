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
    <svg:path fill="#012169" fill-rule="evenodd" d="M0 0h512v512H0z" />
    <svg:g transform="translate(-148.7 90.5)scale(.60566)">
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
    <svg:g transform="rotate(82 418.7 105.1)scale(.60566)">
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
    <svg:g transform="rotate(82 418.7 105.1)scale(.60566)">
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
    <svg:g transform="translate(-148.7 90.5)scale(.60566)">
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
    <svg:path fill="#012169" d="M0 0h256v256H0z" />
    <svg:path
      fill="#fff"
      d="M0 0h34l222 222v34h-34L0 34Zm222 0h34v34L34 256H0v-34Z"
    />
    <svg:path
      fill="#c8102e"
      d="M150.7 128 256 233.3V256L128 128ZM128 150.7 22.7 256H0l128-128ZM0 0l128 128h-22.7L0 22.7Zm233.3 0H256L128 128v-22.7Z"
    />
    <svg:path fill="#fff" d="M88 0v256h80V0zM0 88v80h256V88z" />
    <svg:path fill="#c8102e" d="M104 0v256h48V0zM0 104v48h256v-48z" />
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
