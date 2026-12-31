import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { downloadsFor } from '../data/downloads';
import { PROJECTS } from '../data/projects';
import { STUDIO } from '../data/studio';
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
        } @else if (item.project.pricing === 'license') {
          <div>
            <p>{{ t().project.paidNote }}</p>
            <a class="btn" [href]="licenseMail(item.project.name)">{{ t().project.askLicense }}</a>
          </div>
        } @else {
          <p>{{ t().downloads.soon }}</p>
        }
      </section>
    }
    <section class="row">
      <h2>{{ t().project.custom.title }}</h2>
      <div>
        <p>{{ t().project.custom.text }}</p>
        <a class="btn quiet" routerLink="/work-with-us">{{ t().project.custom.action }}</a>
      </div>
    </section>
  `,
  styles: `
    .row {
      margin-top: 32px;
      padding-top: 32px;
    }
    .lead + .row {
      margin-top: 56px;
    }
    .row p + .btn {
      margin-top: 20px;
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

  /** Paid apps are listed with a link to ask for a license, never with their file. */
  protected readonly items = PROJECTS.map((project) => ({
    project,
    ready: downloadsFor(project.id).length > 0,
  })).filter((item) => item.ready || item.project.id !== 'kotlib');

  protected licenseMail(name: string) {
    return `mailto:${STUDIO.email}?subject=${encodeURIComponent(`${this.t().project.licenseSubject} ${name}`)}`;
  }
}
