import { Dialog } from '@angular/cdk/dialog';
import { OverlayPositionBuilder } from '@angular/cdk/overlay';
import {
  Component,
  TemplateRef,
  ViewEncapsulation,
  inject,
  viewChild,
} from '@angular/core';

import { SiXIcon } from '@semantic-icons/lucide-icons';
import { Icon } from '@semantic-icons/nx-generators';

import { IconService } from '../services/icon.service';
import { CodeHighlighter } from './code-highlighter';
import { SafeHtmlPipe } from './safe-html.pipe';

@Component({
  selector: 'app-icon-display',
  imports: [SafeHtmlPipe, CodeHighlighter, SiXIcon],
  template: `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <!-- Icon Grid -->
      <div class="bg-white shadow overflow-hidden rounded-lg">
        <div class="px-4 py-5 sm:p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            Available Icons
          </h3>

          @let iconsValue = icons();
          @if (iconsValue?.length === 0) {
            <div class="text-gray-500 text-center py-8">
              No icons found matching your search criteria.
            </div>
          }

          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            @for (icon of iconsValue; track icon.id) {
              <button
                class="p-3 border rounded-md cursor-pointer hover:bg-gray-50 flex flex-col items-center transition-colors"
                [class.bg-indigo-50]="selectedIcon?.id === icon.id"
                [class.border-indigo-500]="selectedIcon?.id === icon.id"
                (click)="selectIcon(icon)"
              >
                <div
                  class="h-12 w-12 flex items-center justify-center"
                  [innerHTML]="icon.svgContent | safeHtml"
                ></div>
                <div class="mt-2 text-xs text-center text-gray-700">
                  {{ icon.name }}
                </div>
              </button>
            }
          </div>
        </div>
      </div>

      <ng-template #sheet let-dialogRef="dialogRef">
        <!-- Icon Details -->
        <div
          class="relative h-full overflow-y-auto border-l bg-white shadow-lg motion-safe:animate-in motion-safe:slide-in-from-right"
        >
          <div class="p-6">
            <button
              class="absolute right-4 top-4 cursor-pointer rounded-sm p-1 text-gray-600 hover:text-gray-900"
              (click)="dialogRef.close()"
              type="button"
            >
              <svg class="size-4" siXIcon></svg>
              <span class="sr-only">Close</span>
            </button>

            <div class="px-4 py-5 sm:p-6">
              <h3
                class="text-lg font-medium text-gray-900 mb-4"
                id="icon-details-title"
              >
                Icon Details
              </h3>

              @if (!selectedIcon) {
                <div class="text-gray-500 text-center py-8">
                  Select an icon to view details
                </div>
              }

              @if (selectedIcon) {
                <div class="space-y-4">
                  <div class="flex items-center justify-center py-4">
                    <div
                      class="h-24 w-24"
                      [innerHTML]="selectedIcon.svgContent | safeHtml"
                    ></div>
                  </div>
                  <div>
                    <h4 class="text-sm font-medium text-gray-700">Name</h4>
                    <p class="mt-1 text-gray-900">{{ selectedIcon.name }}</p>
                  </div>
                  <div>
                    <h4 class="text-sm font-medium text-gray-700">Tags</h4>
                    <div class="mt-1 flex flex-wrap gap-2">
                      @for (tag of selectedIcon.tags; track tag) {
                        <span
                          class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
                        >
                          {{ tag }}
                        </span>
                      }
                    </div>
                  </div>
                  <div>
                    <h4 class="text-sm font-medium text-gray-700">SVG Code</h4>
                    <app-code-highlighter
                      [code]="selectedIcon.svgContent"
                      language="angular-html"
                    />
                  </div>
                  @if (selectedIcon.componentContent) {
                    <div>
                      <h4 class="text-sm font-medium text-gray-700">
                        Component Code
                      </h4>
                      <app-code-highlighter
                        [code]="selectedIcon.componentContent"
                        language="angular-ts"
                      />
                    </div>
                  }
                </div>
              }
            </div>
          </div>
        </div>
      </ng-template>
    </div>
  `,
  styles: ``,
  encapsulation: ViewEncapsulation.None,
})
export class IconDisplay {
  private readonly dialog = inject(Dialog);
  private readonly position = inject(OverlayPositionBuilder);

  private readonly sheetRef = viewChild.required<TemplateRef<unknown>>('sheet');

  readonly icons = inject(IconService).icons;
  selectedIcon: Icon | null = null;

  selectIcon(icon: Icon): void {
    this.selectedIcon = icon;
    this.dialog.open(this.sheetRef(), {
      ariaLabelledBy: 'icon-details-title',
      positionStrategy: this.position.global().right().top(),
      width: '300px',
      maxWidth: '100vw',
      height: '100%',
    });
  }

  copyToClipboard(text: string): void {
    navigator.clipboard.writeText(text).then(
      () => {
        alert('Copied to clipboard!');
      },
      (err) => {
        console.error('Could not copy text: ', err);
      },
    );
  }
}
