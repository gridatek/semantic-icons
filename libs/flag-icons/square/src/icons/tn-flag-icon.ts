import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siTnFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#e70013" d="M0 0h512v512H0z" />
    <svg:circle cx="256" cy="256" r="128" fill="#fff" />
    <svg:circle cx="256" cy="256" r="96" fill="#e70013" />
    <svg:circle cx="281.6" cy="256" r="76.8" fill="#fff" />
    <svg:path
      fill="#e70013"
      d="m224 256 39.8-13v-41.8l24.6 33.9 39.8-13-24.6 33.9 24.6 33.9-39.8-13-24.6 33.9v-41.9z"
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
export class SiTnFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
