import { Component, inject } from '@angular/core';
import { I18n, LANGS } from '../i18n/i18n';

@Component({
  selector: 'app-language-switch',
  template: `
    <div role="group" [attr.aria-label]="i18n.t().language">
      @for (l of langs; track l.id) {
        <button
          type="button"
          [lang]="l.id"
          [attr.aria-pressed]="l.id === i18n.lang()"
          (click)="i18n.use(l.id)"
        >
          {{ l.label }}
        </button>
      }
    </div>
  `,
  styles: `
    div {
      display: flex;
      flex-wrap: wrap;
      gap: 0 16px;
    }
    button {
      min-height: 40px;
      padding: 0;
      border: 0;
      background: none;
      color: var(--text-2);
      font: 400 0.875rem/1 var(--sans);
      cursor: pointer;
    }
    button:hover {
      color: var(--text);
    }
    button[aria-pressed='true'] {
      color: var(--yellow);
      font-weight: 600;
    }
  `,
})
export class LanguageSwitch {
  protected readonly i18n = inject(I18n);
  protected readonly langs = LANGS;
}
