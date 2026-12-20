import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siEveIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:title>eve</svg:title>
    <svg:path
      d="M0 8.25v1.2h10.725v-1.2Zm16 0-6 7.5h1.6l5-6.3H24v-1.2ZM0 11.4v1.2h5.5v-1.2Zm18.5 0v1.2H24v-1.2ZM0 14.55v1.2h6.5v-1.2Zm17.5 0v1.2H24v-1.2Z"
    />
  `,
  host: {
    role: 'img',
    '[attr.aria-label]': 'ariaLabel()',
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.viewBox]': 'viewBox()',
    '[attr.fill]': 'fill()',
    'data-slot': 'icon',
    'data-brand-color': '#000000',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiEveIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  // Accessibility inputs
  readonly ariaLabel = input<string>('eve icon');
  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('#000000');
}
