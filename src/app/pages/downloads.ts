import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { downloadsFor } from '../data/downloads';
import { PROJECTS } from '../data/projects';
import { I18n } from '../i18n/i18n';
import { FileList } from '../ui/file-list';

@Component({
  imports: [RouterLink, FileList],
  template: `
    <h1>{{ t().downloads.title }}</h1>
    <p class="lead">
      {{ t().downloads.lead }}
      <a class="link" routerLink="/docs/install-android">{{ t().downloads.steps }}</a>
    </p>
    @for (item of items; track item.project.id) {
      <section class="row">
        <h2>
          <a [routerLink]="['/projects', item.project.id]">
            <img [src]="item.project.icon" alt="" width="32" height="32" /><bdi>{{
              item.project.name
            }}</bdi>
          </a>
        </h2>
        @if (item.ready) {
          <app-file-list [projectId]="item.project.id" />
        } @else {
          <p>{{ t().downloads.soon }}</p>
        }
      </section>
    }
  `,
  styles: `
    .row {
      margin-top: 32px;
      padding-top: 32px;
    }
    .lead + .row {
      margin-top: 56px;
    }
    h2 a {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
    }
    h2 a:hover {
      color: var(--yellow);
    }
  `,
})
export class Downloads {
  protected readonly t = inject(I18n).t;

  /** Licensed products are sold, not downloaded, so they are listed only when a file is offered. */
  protected readonly items = PROJECTS.map((project) => ({
    project,
    ready: downloadsFor(project.id).length > 0,
  })).filter((item) => item.ready || item.project.pricing !== 'license');
}
