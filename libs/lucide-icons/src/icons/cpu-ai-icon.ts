import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siCpuAiIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path d="M12 20v2" />
    <svg:path d="M12 2v2" />
    <svg:path d="M16 9v6" />
    <svg:path d="M17 20v2" />
    <svg:path d="M17 2v2" />
    <svg:path d="M2 12h2" />
    <svg:path d="M2 17h2" />
    <svg:path d="M2 7h2" />
    <svg:path d="M20 12h2" />
    <svg:path d="M20 17h2" />
    <svg:path d="M20 7h2" />
    <svg:path d="M7 20v2" />
    <svg:path d="M7 2v2" />
    <svg:path d="M8 13h4" />
    <svg:path d="M8 15v-4a2 2 0 0 1 4 0v4" />
    <svg:rect x="4" y="4" width="16" height="16" rx="2" />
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
export class SiCpuAiIcon {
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
