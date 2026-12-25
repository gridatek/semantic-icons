import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siLeatherOffIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path
      d="M18.014 12.357a5 5 0 0 1 1.907-4.296c.435-.34.643-.934.396-1.428l-.63-1.259c-.301-.603-1.122-.731-1.763-.522a3 3 0 0 1-3.756-1.87C13.987 2.46 13.554 2 13.002 2h-2.004c-.552 0-.985.46-1.166.982a3 3 0 0 1-.41.783"
    />
    <svg:path d="m2 2 20 20" />
    <svg:path
      d="M4.897 4.863a1 1 0 0 0-.584.512l-.63 1.26c-.246.494-.038 1.087.396 1.427a5 5 0 0 1 0 7.875c-.434.34-.642.934-.396 1.427l.799 1.598c.309.618 1.152.74 1.774.438a4 4 0 0 1 5.584 2.479.17.17 0 0 0 .319 0 4 4 0 0 1 5.586-2.479c.496.242 1.134.213 1.528-.124"
    />
  `,
  host: {
    '[attr.aria-hidden]': 'ariaHidden()',
    '[attr.xmlns]': 'xmlns',
    '[attr.width]': 'width()',
    '[attr.height]': 'height()',
    '[attr.viewBox]': 'viewBox()',
    '[attr.fill]': 'fill()',
    '[attr.stroke]': 'stroke()',
    '[attr.stroke-width]': 'strokeWidth()',
    '[attr.stroke-linecap]': 'strokeLinecap()',
    '[attr.stroke-linejoin]': 'strokeLinejoin()',
    'data-slot': 'icon',
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiLeatherOffIcon {
  protected readonly xmlns = 'http://www.w3.org/2000/svg';

  readonly ariaHidden = input<boolean | 'true' | 'false'>(true);

  readonly width = input<string | number>('24');

  readonly height = input<string | number>('24');

  readonly viewBox = input<string>('0 0 24 24');

  readonly fill = input<string>('none');

  readonly stroke = input<string>('currentColor');

  readonly strokeWidth = input<string | number>('2', {
    alias: 'stroke-width',
  });

  readonly strokeLinecap = input<string>('round', {
    alias: 'stroke-linecap',
  });

  readonly strokeLinejoin = input<string>('round', {
    alias: 'stroke-linejoin',
  });
}
