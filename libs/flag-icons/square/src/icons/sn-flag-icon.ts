import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siSnFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#00853f" d="M0 0h512v512H0z" />
    <svg:path fill="#fdef42" d="M170.7 0H512v512H170.7z" />
    <svg:path fill="#e31b23" d="M341.3 0H512v512H341.3z" />
    <svg:path
      fill="#00853f"
      d="m256 175.3 47.5 146-124.3-90.2h153.6l-124.3 90.2z"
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
export class SiSnFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 512 512');
}
