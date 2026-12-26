import { Component, computed, inject, signal } from '@angular/core';
import { PROJECTS, Project } from '../data/projects';
import { I18n } from '../i18n/i18n';
import { Content } from '../i18n/types';
import { ProjectCard } from '../ui/project-card';

const FILTERS: { label: (t: Content) => string; test: (p: Project) => boolean }[] = [
  { label: (t) => t.projects.all, test: () => true },
  { label: (t) => t.pricing.free, test: (p) => p.pricing === 'free' },
  { label: (t) => t.pricing.subscription, test: (p) => p.pricing === 'subscription' },
  { label: (t) => t.pricing.license, test: (p) => p.pricing === 'license' },
  { label: (t) => t.projects.offline, test: (p) => p.connection !== 'online' },
];

@Component({
  imports: [ProjectCard],
  template: `
    <h1>{{ t().projects.title }}</h1>
    <p class="lead">{{ t().projects.lead }}</p>
    <div class="filters" role="group" [attr.aria-label]="t().projects.filterLabel">
      @for (filter of filters; track filter) {
        <button
          type="button"
          [attr.aria-pressed]="filter === current()"
          (click)="current.set(filter)"
        >
          {{ filter.label(t()) }}
        </button>
      }
    </div>
    <h2 class="sr" aria-live="polite">{{ t().projects.count }} {{ shown().length }}</h2>
    <div class="shelf">
      @for (project of shown(); track project.id) {
        <app-project-card [project]="project" />
      }
    </div>
  `,
  styles: `
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 24px;
      margin: 40px 0 32px;
      border-bottom: 1px solid var(--line);
    }
    button {
      min-height: 44px;
      padding: 0;
      border: 0;
      border-bottom: 2px solid transparent;
      background: none;
      color: var(--text-2);
      font: 400 0.9375rem/1 var(--mono);
      cursor: pointer;
    }
    button:hover {
      color: var(--text);
    }
    button[aria-pressed='true'] {
      border-color: var(--yellow);
      color: var(--text);
    }
  `,
})
export class Projects {
  protected readonly t = inject(I18n).t;

  /** Only filters that match something are offered. */
  protected readonly filters = FILTERS.filter((f) => PROJECTS.some(f.test));
  protected readonly current = signal(this.filters[0]);
  protected readonly shown = computed(() => PROJECTS.filter(this.current().test));
}
