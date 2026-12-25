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
    <svg:path fill="#012169" fill-rule="evenodd" d="M0 0h640v480H0z" />
    <svg:path fill="#fff" d="m480 64.6 21.6 66.5L445 90h70l-56.6 41z" />
    <svg:path fill="#cc142b" d="m480 77 14.3 44-37.4-27.2H503L465.7 121z" />
    <svg:path
      fill="#fff"
      d="m571.6 148.2 19.2 59.2-50.4-36.6h62.3l-50.4 36.6z"
    />
    <svg:path
      fill="#cc142b"
      d="m571.6 160.7 11.9 36.6-31.2-22.7h38.5l-31.2 22.7z"
    />
    <svg:path fill="#fff" d="m373.2 172 21.6 66.5-56.6-41h70l-56.6 41z" />
    <svg:path
      fill="#cc142b"
      d="m373.2 184.5 14.3 44-37.4-27.2h46.2L359 228.4z"
    />
    <svg:path fill="#fff" d="m480 337.9 24 73.8-62.8-45.6h77.6L456 411.7z" />
    <svg:path fill="#cc142b" d="m480 350.3 16.7 51.3L453 370h54l-43.7 31.7z" />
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
