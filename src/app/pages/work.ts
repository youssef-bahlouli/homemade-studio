import { Component, ElementRef, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { STUDIO } from '../data/studio';
import { I18n } from '../i18n/i18n';
import { LongField } from '../i18n/types';

const PLATFORMS = ['Android', 'iPhone', 'Web', 'Windows', 'Mac', 'Linux'];

/** Windows cuts mailto links near 2,000 characters, so longer briefs are pasted instead. */
const MAILTO_LIMIT = 1900;

const field = (minimum = 1, ...extra: ((c: AbstractControl) => ValidationErrors | null)[]) =>
  new FormControl('', {
    nonNullable: true,
    validators: [
      (c) => {
        const length = (c.value as string).trim().length;
        if (!length) return { required: true };
        return length < minimum ? { short: minimum - length } : null;
      },
      ...extra,
    ],
  });

const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
};

const LONG_FIELDS: LongField[] = ['goal', 'useCases', 'requirements', 'role'];

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <h1>{{ w().title }}</h1>
    <p class="lead">{{ w().lead }}</p>

    <section class="row">
      <h2>{{ w().rulesTitle }}</h2>
      <ul class="rules">
        @for (rule of w().rules; track rule) {
          <li>
            <strong>{{ rule.title }}</strong> {{ rule.text }}
          </li>
        }
      </ul>
    </section>

    <section class="row">
      <h2>{{ w().detailTitle }}</h2>
      <div class="pairs">
        <div class="sample">
          <h3>{{ w().weakTitle }}</h3>
          <p>{{ w().weak }}</p>
        </div>
        <div class="sample good">
          <h3>{{ w().goodTitle }}</h3>
          <p>{{ w().good }}</p>
        </div>
      </div>
    </section>

    <section class="row" id="brief">
      <h2>{{ w().briefTitle }}</h2>
      <div>
        <div class="notice">
          <h3>{{ w().notice.title }}</h3>
          <p>{{ w().notice.text }}</p>
        </div>
        <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
          <p>{{ w().required }}</p>

          <div class="two">
            <div class="field">
              <label for="name">{{ w().name }}</label>
              <input
                id="name"
                formControlName="name"
                autocomplete="name"
                [attr.aria-invalid]="bad('name')"
                aria-describedby="name-e"
              />
              <p class="error" id="name-e">{{ bad('name') ? w().nameError : '' }}</p>
            </div>
            <div class="field">
              <label for="email">{{ w().email }}</label>
              <input
                id="email"
                type="email"
                formControlName="email"
                autocomplete="email"
                dir="ltr"
                [attr.aria-invalid]="bad('email')"
                aria-describedby="email-e"
              />
              <p class="error" id="email-e">{{ bad('email') ? w().emailError : '' }}</p>
            </div>
          </div>

          <fieldset formGroupName="platforms" aria-describedby="platforms-e">
            <legend>{{ w().platforms }}</legend>
            <div class="checks">
              @for (p of platforms; track p) {
                <label class="check"
                  ><input type="checkbox" [formControlName]="p" />{{ i18n.name(p) }}</label
                >
              }
            </div>
            <p class="error" id="platforms-e">{{ bad('platforms') ? w().platformsError : '' }}</p>
          </fieldset>

          @for (f of longFields; track f) {
            <div class="field">
              <label [for]="f">{{ w().long[f].label }}</label>
              <p class="hint" [id]="f + '-h'">{{ w().long[f].hint }}</p>
              <textarea
                [id]="f"
                [formControlName]="f"
                rows="5"
                [attr.aria-invalid]="bad(f)"
                [attr.aria-describedby]="f + '-h ' + f + '-e'"
              ></textarea>
              <p class="error" [id]="f + '-e'">{{ longError(f) }}</p>
            </div>
          }

          <div class="two">
            <div class="field">
              <label for="budget">{{ w().budget }}</label>
              <input
                id="budget"
                formControlName="budget"
                [placeholder]="w().budgetHint"
                [attr.aria-invalid]="bad('budget')"
                aria-describedby="budget-e"
              />
              <p class="error" id="budget-e">{{ bad('budget') ? w().budgetError : '' }}</p>
            </div>
            <div class="field">
              <label for="deadline">{{ w().deadline }}</label>
              <input
                id="deadline"
                type="date"
                formControlName="deadline"
                [min]="today"
                [attr.aria-invalid]="bad('deadline')"
                aria-describedby="deadline-e"
              />
              <p class="error" id="deadline-e">{{ bad('deadline') ? w().deadlineError : '' }}</p>
            </div>
          </div>

          <div class="field">
            <label class="check">
              <input type="checkbox" formControlName="agree" aria-describedby="agree-e" />
              {{ w().agree }}
            </label>
            <p class="error" id="agree-e">{{ bad('agree') ? w().agreeError : '' }}</p>
          </div>

          <div class="actions">
            @if (studio.whatsapp) {
              <button class="btn" type="button" (click)="whatsapp()">{{ w().whatsapp }}</button>
            }
            <button class="btn" [class.quiet]="studio.whatsapp" type="submit">
              {{ w().openEmail }}
            </button>
            <button class="btn quiet" type="button" (click)="copyOnly()">{{ w().copy }}</button>
          </div>
          <p class="status" role="status">{{ status() }}</p>
          <p class="hint">
            {{ studio.whatsapp ? w().noteWhatsapp : w().noteEmail }} {{ w().noteSend }}
          </p>
        </form>
      </div>
    </section>
  `,
  styles: `
    h1 {
      max-width: 24ch;
    }
    .rules {
      display: grid;
      gap: 18px;
      max-width: 66ch;
      color: var(--text-2);
    }
    .rules strong {
      color: var(--text);
      font-weight: 600;
    }
    .notice {
      max-width: 720px;
      margin-bottom: 32px;
      padding: 20px;
      border: 1px solid var(--yellow);
    }
    .notice h3 {
      margin-bottom: 8px;
      color: var(--yellow);
    }
    .sample {
      padding: 20px;
      background: var(--surface);
    }
    .sample h3 {
      margin-bottom: 8px;
      color: var(--text-2);
    }
    .sample.good h3 {
      color: var(--yellow);
    }
    form {
      display: grid;
      gap: 28px;
      max-width: 720px;
    }
    .two {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
      gap: 28px 24px;
    }
    fieldset {
      min-width: 0;
      margin: 0;
      padding: 0;
      border: 0;
    }
    legend,
    .field > label:not(.check) {
      display: block;
      padding: 0;
      margin-bottom: 8px;
      font-weight: 600;
    }
    input:not([type='checkbox']),
    textarea {
      width: 100%;
      min-height: 46px;
      padding: 10px 14px;
      border: 1px solid var(--line-strong);
      border-radius: 0;
      background: var(--surface);
      color-scheme: dark;
    }
    textarea {
      display: block;
      resize: vertical;
    }
    [aria-invalid='true'] {
      border-color: var(--danger) !important;
    }
    ::placeholder {
      color: var(--text-3);
      opacity: 1;
    }
    .checks {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 28px;
    }
    .check {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-height: 40px;
      cursor: pointer;
    }
    [type='checkbox'] {
      flex: none;
      width: 18px;
      height: 18px;
      margin: 0;
      accent-color: var(--yellow);
    }
    .hint {
      margin-bottom: 10px;
      color: var(--text-3);
      font-size: 0.9375rem;
    }
    .error {
      color: var(--danger);
      font-size: 0.875rem;
    }
    .error:not(:empty) {
      margin-top: 6px;
    }
    .actions {
      margin-top: 0;
    }
    .status {
      color: var(--text);
    }
    .status:empty {
      display: none;
    }
  `,
})
export class Work {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly i18n = inject(I18n);
  protected readonly w = computed(() => this.i18n.t().work);
  protected readonly studio = STUDIO;
  protected readonly platforms = PLATFORMS;
  protected readonly today = today();
  protected readonly status = signal('');
  private readonly tried = signal(false);

  protected readonly longFields = LONG_FIELDS;

  protected readonly form = new FormGroup({
    name: field(),
    email: field(1, Validators.email),
    platforms: new FormGroup(
      Object.fromEntries(PLATFORMS.map((p) => [p, new FormControl(false, { nonNullable: true })])),
      (group) => (Object.values(group.value).some(Boolean) ? null : { required: true }),
    ),
    goal: field(60),
    useCases: field(150),
    requirements: field(80),
    role: field(40),
    budget: field(1, (c) =>
      /\d/.test(c.value) && /\p{L}|\p{Sc}/u.test(c.value) ? null : { budget: true },
    ),
    deadline: field(1, (c) => (c.value && c.value < today() ? { past: true } : null)),
    agree: new FormControl(false, { nonNullable: true, validators: Validators.requiredTrue }),
  });

  protected bad(key: string) {
    const control = this.form.get(key)!;
    return control.invalid && (this.tried() || (control.touched && control.dirty));
  }

  protected longError(key: LongField) {
    if (!this.bad(key)) return '';
    const missing = this.form.controls[key].errors?.['short'];
    return missing ? this.w().longShort.replace('{n}', missing) : this.w().longEmpty;
  }

  protected async submit() {
    if (!this.check()) return;
    const subject = this.w().subject.replace('{name}', () => this.form.controls.name.value.trim());
    const link = (body: string) =>
      `mailto:${STUDIO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;

    const brief = this.text();
    const full = link(brief);
    const copied = await this.copy(brief);

    if (full.length <= MAILTO_LIMIT) {
      this.status.set(copied ? this.w().emailOpenedCopied : this.w().emailOpened);
      location.href = full;
    } else if (copied) {
      this.status.set(this.w().paste);
      location.href = link(this.w().pasteBody);
    } else {
      this.status.set(this.w().tooLong);
    }
  }

  protected whatsapp() {
    if (!this.check()) return;
    this.status.set(this.w().whatsappOpened);
    window.open(
      `https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(this.text())}`,
      '_blank',
      'noopener',
    );
  }

  protected async copyOnly() {
    if (!this.check()) return;
    this.status.set(
      (await this.copy(this.text())) ? `${this.w().copied} ${STUDIO.email}` : this.w().copyBlocked,
    );
  }

  private check() {
    this.tried.set(true);
    if (this.form.valid) return true;
    this.status.set(this.w().invalid);
    const key = Object.entries(this.form.controls).find(([, c]) => c.invalid)![0];
    const root = this.host.nativeElement;
    const target =
      key === 'platforms'
        ? root.querySelector('fieldset input')
        : root.querySelector(`[formControlName="${key}"], #${key}`);
    (target as HTMLElement | null)?.focus();
    return false;
  }

  private text() {
    const v = this.form.getRawValue();
    const words = this.w();
    return [
      `${words.from}: ${v.name.trim()} (${v.email.trim()})`,
      `${words.runsOn}: ${this.i18n.names(PLATFORMS.filter((p) => v.platforms[p]))}`,
      `${words.budget}: ${v.budget.trim()}`,
      `${words.neededBy}: ${v.deadline}`,
      ...LONG_FIELDS.map((f) => `\n${words.long[f].label}\n${v[f].trim()}`),
      `\n${words.agree}`,
    ].join('\n');
  }

  private async copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      return false;
    }
  }
}
