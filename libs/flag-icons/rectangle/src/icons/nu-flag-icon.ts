import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siNuFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#fedd00" d="M0 0h640v480H0z" />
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
    <svg:circle cx="160" cy="120" r="40.8" fill="#012169" />
    <svg:path
      fill="#fedd00"
      d="m160 79.2 24 73.8-62.8-45.6h77.6L136 153M66.7 98.3l14 43.4L43.9 115h45.7l-37 26.8m200.7-43.5 14.1 43.4-36.9-26.8h45.7l-37 26.8M160 178.3l14.1 43.4-37-26.8h45.7l-37 26.8M160 18.3l14.1 43.4-37-26.8h45.7l-37 26.8"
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
export class SiNuFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
