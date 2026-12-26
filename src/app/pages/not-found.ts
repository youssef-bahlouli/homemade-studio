import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../i18n/i18n';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <h1>{{ t().notFound.title }}</h1>
    <p class="lead">{{ t().notFound.lead }}</p>
    <div class="actions">
      <a class="btn" routerLink="/projects">{{ t().home.seeProjects }}</a>
    </div>
  `,
})
export class NotFound {
  protected readonly t = inject(I18n).t;
}
