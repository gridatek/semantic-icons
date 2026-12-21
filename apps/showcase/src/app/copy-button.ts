import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  input,
  signal,
} from '@angular/core';

import { ScButton } from '@semantic-components/ui';
import { SiCheckIcon, SiCopyIcon } from '@semantic-icons/lucide-icons';

@Component({
  selector: 'app-copy-button',
  imports: [ScButton, SiCheckIcon, SiCopyIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [variant]="primary() ? 'default' : 'outline'"
      [attr.aria-label]="label()"
      [title]="label()"
      (click)="copy()"
      scButton
    >
      @if (status() === 'Copied') {
        <svg siCheckIcon></svg>
      } @else {
        <svg siCopyIcon></svg>
      }
      <span aria-live="polite">{{ status() || label() }}</span>
    </button>
  `,
})
export class CopyButton {
  readonly label = input('Copy');
  readonly value = input.required<string>();
  readonly primary = input(false);
  protected readonly status = signal('');
  private timer?: ReturnType<typeof setTimeout>;
  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }
  protected async copy() {
    try {
      await navigator.clipboard.writeText(this.value());
      this.status.set('Copied');
    } catch {
      this.status.set('Copy failed');
    }
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.status.set(''), 2000);
  }
}
