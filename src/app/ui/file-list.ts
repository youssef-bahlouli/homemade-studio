import { Component, computed, inject, input } from '@angular/core';
import { downloadsFor, megabytes } from '../data/downloads';
import { I18n } from '../i18n/i18n';

@Component({
  selector: 'app-file-list',
  template: `
    <ul>
      @for (file of files(); track file.name) {
        <li>
          <div>
            <strong>{{ i18n.name(file.system) }}</strong>
            <span
              ><bdi>{{ file.name }}</bdi
              >{{ t().comma }}{{ size(file.size) }} {{ t().megabytes }}{{ t().comma
              }}{{ date(file.updated) }}</span
            >
          </div>
          <a class="btn" [href]="file.url" download
            >{{ t().project.download }}<span class="sr"> {{ file.name }}</span></a
          >
        </li>
      }
    </ul>
  `,
  styles: `
    li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px 24px;
      padding: 16px 0;
      border-bottom: 1px solid var(--line);
    }
    li:first-child {
      padding-top: 0;
    }
    strong {
      display: block;
      font-weight: 600;
    }
    div span {
      color: var(--text-3);
      font-size: 0.875rem;
      overflow-wrap: anywhere;
    }
  `,
})
export class FileList {
  readonly projectId = input.required<string>();
  protected readonly files = computed(() => downloadsFor(this.projectId()));
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly size = megabytes;

  protected date(value: string) {
    const locale = this.i18n.rtl() ? 'ar-MA' : 'en-GB';
    return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(value));
  }
}
