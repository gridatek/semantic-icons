import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

@Component({
  selector: 'svg[siLoaderSlowIcon]',
  standalone: true,
  imports: [],
  template: `
    <svg:path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <svg:path d="M12 6.5l0 -4" />
    <svg:path d="M15.061 4.609l.574 -1.386" />
    <svg:path d="M15.889 8.111l2.828 -2.828" />
    <svg:path d="M19.391 8.939l1.386 -.574" />
    <svg:path d="M17.5 12l4 0" />
    <svg:path d="M19.391 15.061l1.386 .574" />
    <svg:path d="M15.889 15.889l2.828 2.828" />
    <svg:path d="M15.061 19.391l.574 1.386" />
    <svg:path d="M12 17.5l0 4" />
    <svg:path d="M8.939 19.391l-.574 1.386" />
    <svg:path d="M8.111 15.889l-2.828 2.828" />
    <svg:path d="M4.609 15.061l-1.386 .574" />
    <svg:path d="M6.5 12l-4 0" />
    <svg:path d="M4.609 8.939l-1.386 -.574" />
    <svg:path d="M8.111 8.111l-2.828 -2.828" />
    <svg:path d="M8.939 4.609l-.574 -1.386" />
  `,
  host: {
    role: 'img',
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
  },
  styles: ``,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiLoaderSlowIcon {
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
