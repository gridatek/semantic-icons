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
    <svg:path fill="#d20000" d="M0 0h640v480H0z" />
    <svg:path fill="#ffe600" d="M0 0h108.8l249.4 274.5z" />
    <svg:path fill="#ffe600" d="M640 0H531.2L281.8 274.5z" />
    <svg:path fill="#ffe600" d="M0 480h108.8l249.4-274.5z" />
    <svg:path fill="#ffe600" d="M640 480H531.2L281.8 205.5z" />
    <svg:path
      fill="#ffe600"
      d="m0 192 640 96v-96L0 288zM272 0h96l-48 188.6zm0 480h96l-48-188.6z"
    />
    <svg:circle
      cx="320"
      cy="240"
      r="77.1"
      fill="#ffe600"
      stroke="#d20000"
      stroke-width="17.1"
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

  readonly viewBox = input<string>('0 0 640 480');
}
