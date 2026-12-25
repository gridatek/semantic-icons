import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCdFlagIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path fill="#007fff" d="M0 0h640v480H0z" />
    <svg:path fill="#f7d618" d="M600 0 0 360v120h40l600-360V0z" />
    <svg:path fill="#ce1021" d="M640 0 0 384v96L640 96z" />
    <svg:path fill="#f7d618" d="m116.8 31 55.8 171.6-146-106H207l-146 106z" />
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
export class SiCdFlagIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly viewBox = input<string>('0 0 640 480');
}
