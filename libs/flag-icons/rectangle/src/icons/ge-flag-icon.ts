import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siGeFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#fff" d="M0 0h640v480H0z" />
    <svg:path fill="red" d="M272 0h96v480h-96z" />
    <svg:path
      fill="red"
      d="M0 192h640v96H0zM119.1 46.9a130 130 0 0 0 33.8 0 250 250 0 0 0 0 98.2 130 130 0 0 0-33.8 0 250 250 0 0 0 0-98.2m66 32.2a130 130 0 0 0 0 33.8 250 250 0 0 0-98.2 0 130 130 0 0 0 0-33.8 250 250 0 0 0 98.2 0m-66 255.8a130 130 0 0 0 33.8 0 250 250 0 0 0 0 98.2 130 130 0 0 0-33.8 0 250 250 0 0 0 0-98.2m66 32.2a130 130 0 0 0 0 33.8 250 250 0 0 0-98.2 0 130 130 0 0 0 0-33.8 250 250 0 0 0 98.2 0M487.1 47a130 130 0 0 0 33.8 0 250 250 0 0 0 0 98.2 130 130 0 0 0-33.8 0 250 250 0 0 0 0-98.2m66 32.2a130 130 0 0 0 0 33.8 250 250 0 0 0-98.2 0 130 130 0 0 0 0-33.8 250 250 0 0 0 98.2 0m-66 255.8a130 130 0 0 0 33.8 0 250 250 0 0 0 0 98.2 130 130 0 0 0-33.8 0 250 250 0 0 0 0-98.2m66 32.2a130 130 0 0 0 0 33.8 250 250 0 0 0-98.2 0 130 130 0 0 0 0-33.8 250 250 0 0 0 98.2 0"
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
export class SiGeFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
