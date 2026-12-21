import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Field, FieldLabel } from '@ui-sdk/react/field';
import { GlassActionButton } from '@/components/liquid-glass';
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input';
import { GlassSelect } from '@/components/liquid-glass/glass-select';
import { Textarea } from '@/components/ui/textarea';
import { http } from '@/lib/http';

type Option = { value: string; label: string };

export type ContactFormProps = {
  /** Web3Forms public key; null shows the "not connected" state and every send fails gracefully. */
  accessKey: string | null;
  email: string;
  privacyHref: string;
  /** Pre-selected problem option (service pages). Without it, `?servico=` / `?service=` on the URL is read. */
  problem?: string;
  /** Service key -> problem option, to read `?servico=seo`. */
  serviceProblems: Record<string, string>;
  problems: Option[];
  deadlines: Option[];
  t: {
    name: string;
    email: string;
    problem: string;
    deadline: string;
    message: string;
    messagePlaceholder: string;
    consent: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    selectPlaceholder: string;
    clearLabel: string;
    submit: string;
    pending: string;
    successLabel: string;
    success: string;
    error: string;
    errorLabel: string;
    invalidLabel: string;
    noKey: string;
    errors: { name: string; email: string; emailFormat: string; problem: string; message: string; consent: string };
    subject: string;
  };
};

const label = 'type-small text-muted-foreground';
const errorText = 'type-small text-destructive';

/** "{email}" in a sentence -> the e-mail as a mailto link. */
function withEmail(sentence: string, email: string): ReactNode {
  const [before, after] = sentence.split('{email}');
  return (
    <>
      {before}
      <a href={`mailto:${email}`} className="text-foreground underline underline-offset-4">
        {email}
      </a>
      {after}
    </>
  );
}

export default function ContactForm({ accessKey, email, privacyHref, problem: preset, serviceProblems, problems, deadlines, t }: ContactFormProps) {
  const form = useRef<HTMLFormElement>(null);
  const [problem, setProblem] = useState<string | null>(preset ?? null);
  const [deadline, setDeadline] = useState<string | null>(null);
  const [checked, setChecked] = useState(false); // show the custom errors once a send was tried
  const [invalid, setInvalid] = useState({ problem: false, message: false, consent: false });
  const [status, setStatus] = useState<'idle' | 'sent' | 'failed'>('idle');
  const [buttonError, setButtonError] = useState(t.errorLabel);
  const [resetKey, setResetKey] = useState(0);

  // /contato?servico=seo (static page: the query is only known in the browser).
  useEffect(() => {
    if (preset) return;
    const q = new URLSearchParams(window.location.search);
    const key = q.get('servico') ?? q.get('service') ?? q.get('servicio');
    if (key && serviceProblems[key]) setProblem(serviceProblems[key]);
  }, [preset, serviceProblems]);

  useEffect(() => {
    if (!accessKey) console.warn('[contato] PUBLIC_WEB3FORMS_KEY is not set: the contact form cannot send (see .env.example).');
  }, [accessKey]);

  const readInvalid = (el: HTMLFormElement) => ({
    problem: !problem,
    message: !(el.elements.namedItem('message') as HTMLTextAreaElement).validity.valid,
    consent: !(el.elements.namedItem('consent') as HTMLInputElement).checked,
  });

  /** Runs before the button's own click: an invalid form never starts the send (no pending, no sweep). */
  const validate = () => {
    const el = form.current!;
    const native = el.checkValidity(); // fires `invalid` on each bad field: GlassInput shakes and shows its pill
    const custom = readInvalid(el);
    setChecked(true);
    setInvalid(custom);
    const ok = native && !custom.problem;
    if (!ok) {
      const first = el.querySelector<HTMLElement>(':invalid:not(fieldset)') ?? el.querySelector<HTMLElement>('[role="combobox"]');
      first?.focus();
    }
    return ok;
  };

  const send = async () => {
    const el = form.current!;
    if (!accessKey) throw new Error('no-key');
    const data = new FormData(el);
    const optionLabel = (list: Option[], value: string | null) => list.find((o) => o.value === value)?.label ?? '';
    const res = await http.post<{ success?: boolean; message?: string }>('/submit', {
      access_key: accessKey,
      subject: t.subject,
      from_name: 'Carmassi Studio — site',
      name: data.get('name'),
      email: data.get('email'),
      problem: optionLabel(problems, problem),
      deadline: optionLabel(deadlines, deadline),
      message: data.get('message'),
      page: window.location.href,
      botcheck: data.get('botcheck') ? true : '',
    });
    if (!res.data?.success) throw new Error(res.data?.message ?? 'web3forms');
  };

  return (
    <form
      ref={form}
      noValidate
      onSubmit={(e) => e.preventDefault()}
      onChange={(e) => {
        if (checked) setInvalid(readInvalid(e.currentTarget));
        if (status === 'failed') {
          setStatus('idle');
          setResetKey((k) => k + 1);
        }
      }}
      className="dark grid grid-cols-1 gap-x-10 gap-y-10 text-foreground md:grid-cols-2"
    >
      {/* Honeypot (Web3Forms `botcheck`): hidden from people and screen readers. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <Field name="name" className="relative flex flex-col gap-2">
        <FieldLabel className={label}>{t.name}*</FieldLabel>
        <GlassInput name="name" required autoComplete="name" placeholder={t.namePlaceholder} clearLabel={t.clearLabel} className="w-full" />
        <div className="absolute inset-x-0 top-full z-10 mt-2">
          <GlassInputError match="valueMissing">{t.errors.name}</GlassInputError>
        </div>
      </Field>

      <Field name="email" className="relative flex flex-col gap-2">
        <FieldLabel className={label}>{t.email}*</FieldLabel>
        <GlassInput name="email" type="email" required autoComplete="email" placeholder={t.emailPlaceholder} clearLabel={t.clearLabel} className="w-full" />
        <div className="absolute inset-x-0 top-full z-10 mt-2">
          <GlassInputError match="valueMissing">{t.errors.email}</GlassInputError>
          <GlassInputError match="typeMismatch">{t.errors.emailFormat}</GlassInputError>
        </div>
      </Field>

      <div className="relative">
        <GlassSelect
          name="problem"
          label={`${t.problem}*`}
          placeholder={t.selectPlaceholder}
          options={problems}
          value={problem}
          onValueChange={(v) => {
            setProblem(v);
            if (checked) setInvalid((s) => ({ ...s, problem: !v }));
          }}
          className={`w-full [&>:first-child]:type-small [&>:first-child]:text-muted-foreground ${checked && invalid.problem ? '[&_[role=combobox]]:border-destructive' : ''}`}
        />
        {checked && invalid.problem && (
          <p role="alert" className={`${errorText} absolute top-full mt-2`}>
            {t.errors.problem}
          </p>
        )}
      </div>

      <GlassSelect
        name="deadline"
        label={t.deadline}
        placeholder={t.selectPlaceholder}
        options={deadlines}
        value={deadline}
        onValueChange={setDeadline}
        className="w-full [&>:first-child]:type-small [&>:first-child]:text-muted-foreground"
      />

      <div className="relative flex flex-col gap-2 md:col-span-2">
        <label htmlFor="contato-message" className={label}>
          {t.message}*
        </label>
        {/* Long text: the library has no glass textarea (GlassInput is single-line), so it keeps the approved underline. */}
        <Textarea
          id="contato-message"
          name="message"
          required
          rows={4}
          placeholder={t.messagePlaceholder}
          aria-invalid={checked && invalid.message ? true : undefined}
          aria-describedby={checked && invalid.message ? 'contato-message-error' : undefined}
          className="type-body min-h-28 border-foreground/25 bg-transparent focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent dark:aria-invalid:ring-0"
        />
        {checked && invalid.message && (
          <p id="contato-message-error" className={errorText}>
            {t.errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-6 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <label className="type-small flex cursor-pointer items-center gap-3 text-muted-foreground">
            <input
              type="checkbox"
              name="consent"
              required
              aria-invalid={checked && invalid.consent ? true : undefined}
              aria-describedby={checked && invalid.consent ? 'contato-consent-error' : undefined}
              className="size-4 shrink-0 cursor-pointer accent-primary"
            />
            {/* shortcut: links the last 3 words ("política de privacidade"), true in pt/en/es; give the link its own string when copy moves to ui.json. */}
            <span>
              {t.consent.replace(/\s*\S+\s+\S+\s+\S+$/, ' ')}
              <a href={privacyHref} className="text-foreground underline underline-offset-4">
                {t.consent.match(/\S+\s+\S+\s+\S+$/)?.[0]}
              </a>
            </span>
          </label>
          {checked && invalid.consent && (
            <p id="contato-consent-error" className={errorText}>
              {t.errors.consent}
            </p>
          )}
        </div>
        <div
          className="self-start md:self-auto"
          onClickCapture={(e) => {
            const button = (e.target as HTMLElement).closest('button');
            if (button?.getAttribute('data-state') !== 'idle') return;
            if (!validate()) {
              e.stopPropagation();
              setButtonError(t.invalidLabel);
              setStatus('idle');
            }
          }}
        >
          <GlassActionButton
            size="lg"
            material="tinted"
            className="bg-primary text-primary-foreground"
            pendingLabel={t.pending}
            successLabel={t.successLabel}
            errorLabel={buttonError}
            resetKey={resetKey}
            onAction={() => {
              setButtonError(t.errorLabel);
              return send();
            }}
            onActionError={() => setStatus('failed')}
            sweep={{ from: 'center', colors: ['#2d3f0e', '#4e6a0b', '#8cb31d', '#b9d36a'], change: () => setStatus('sent') }}
          >
            {t.submit}
          </GlassActionButton>
        </div>
      </div>

      <div aria-live="polite" className="md:col-span-2 empty:hidden">
        {status === 'sent' && <p className="type-body text-primary">{t.success}</p>}
        {status === 'failed' && <p className="type-body">{withEmail(accessKey ? t.error : t.noKey, email)}</p>}
        {status === 'idle' && !accessKey && <p className="type-small text-muted-foreground">{withEmail(t.noKey, email)}</p>}
      </div>
    </form>
  );
}
