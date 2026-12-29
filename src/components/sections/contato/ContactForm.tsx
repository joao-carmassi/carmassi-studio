// Contact form (Metalab "Say hey." form clone): hairline-underline 2 x 2 grid, full-width message,
// consent checkbox left and a small pill Submit right whose label slides Enviar -> Enviando -> Recebido.
// Sends to Web3Forms through the shared axios client.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Select as UiSelect, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { http } from '@/lib/http';
import { pillClass } from './pill';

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

type Status = 'idle' | 'pending' | 'sent' | 'failed';
type Errors = Partial<Record<'name' | 'email' | 'problem' | 'message' | 'consent', string>>;

const label = 'type-body text-muted-foreground';
const errorText = 'type-small mt-2 text-destructive';
// Metalab's fields: no box, 1px line, 16 px text, placeholder in the label grey.
const field =
  'type-body h-10 border-foreground/30 bg-transparent py-0 focus-visible:border-foreground focus-visible:ring-0 aria-invalid:border-destructive aria-invalid:ring-0 dark:bg-transparent dark:aria-invalid:ring-0 md:text-[length:inherit]';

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

function Select({ name, options, placeholder, value, onChange, invalid, describedBy }: {
  name: string;
  options: Option[];
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  invalid?: boolean;
  describedBy?: string;
}) {
  // shadcn Select (Radix) styled as Metalab's underline field; the popover opens under it (no native dropdown).
  return (
    <UiSelect name={name} value={value || undefined} onValueChange={onChange}>
      <SelectTrigger
        id={`contato-${name}`}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={`${field} text-[clamp(1rem,0.978rem+0.094vw,1.0625rem)] w-full cursor-pointer rounded-none border-0 border-b pr-0 pl-0 shadow-none data-[size=default]:h-10 dark:bg-transparent dark:hover:bg-transparent [&>svg]:text-foreground ${value ? 'text-foreground' : 'text-muted-foreground'}`}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      {/* `dark`: the form sits on the graphite stage, but the popover portals to <body> (light theme). */}
      <SelectContent position="popper" align="start" className="dark rounded-[12px] border border-border p-1.5 [&_[data-radix-select-viewport]]:flex [&_[data-radix-select-viewport]]:flex-col [&_[data-radix-select-viewport]]:gap-1">
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value} className="type-body text-[clamp(1rem,0.978rem+0.094vw,1.0625rem)] cursor-pointer rounded-[6px] px-2.5 py-2">
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </UiSelect>
  );
}

export default function ContactForm({ accessKey, email, privacyHref, problem: preset, serviceProblems, problems, deadlines, t }: ContactFormProps) {
  const form = useRef<HTMLFormElement>(null);
  const [problem, setProblem] = useState(preset ?? '');
  const [deadline, setDeadline] = useState('');
  const [checked, setChecked] = useState(false); // show errors once a send was tried
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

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

  const readErrors = (el: HTMLFormElement, problemValue = problem, consentValue = consent): Errors => {
    const get = (n: string) => el.elements.namedItem(n) as HTMLInputElement;
    const e: Errors = {};
    if (get('name').validity.valueMissing) e.name = t.errors.name;
    const mail = get('email').validity;
    if (mail.valueMissing) e.email = t.errors.email;
    else if (mail.typeMismatch) e.email = t.errors.emailFormat;
    if (!problemValue) e.problem = t.errors.problem;
    if (!get('message').validity.valid) e.message = t.errors.message;
    if (!consentValue) e.consent = t.errors.consent;
    return e;
  };

  const send = async () => {
    const el = form.current!;
    if (!accessKey) throw new Error('no-key');
    const data = new FormData(el);
    const optionLabel = (list: Option[], value: string) => list.find((o) => o.value === value)?.label ?? '';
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

  const onSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'pending' || status === 'sent') return;
    const el = e.currentTarget;
    const found = readErrors(el);
    setChecked(true);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      // By id: the shadcn Select and Checkbox are buttons (their named form inputs are hidden).
      document.getElementById(`contato-${first}`)?.focus();
      return;
    }
    setStatus('pending');
    try {
      await send();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const err = (k: keyof Errors) => (checked ? errors[k] : undefined);
  const errId = (k: keyof Errors) => (err(k) ? `contato-${k}-error` : undefined);
  const labels: Record<Status, string> = { idle: t.submit, pending: t.pending, sent: t.successLabel, failed: t.errorLabel };
  const order: Status[] = ['idle', 'pending', 'sent', 'failed'];

  return (
    <form
      ref={form}
      noValidate
      onSubmit={onSubmit}
      onChange={(e) => {
        if (checked) setErrors(readErrors(e.currentTarget));
        if (status === 'failed') setStatus('idle');
      }}
      className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 md:gap-y-14"
    >
      {/* Honeypot (Web3Forms `botcheck`): hidden from people and screen readers. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex flex-col gap-1">
        <label htmlFor="contato-name" className={label}>{t.name}*</label>
        <Input id="contato-name" name="name" required autoComplete="name" placeholder={t.namePlaceholder} aria-invalid={!!err('name') || undefined} aria-describedby={errId('name')} className={field} />
        {err('name') && <p id="contato-name-error" className={errorText}>{err('name')}</p>}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="contato-email" className={label}>{t.email}*</label>
        <Input id="contato-email" name="email" type="email" required autoComplete="email" placeholder={t.emailPlaceholder} aria-invalid={!!err('email') || undefined} aria-describedby={errId('email')} className={field} />
        {err('email') && <p id="contato-email-error" className={errorText}>{err('email')}</p>}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="contato-problem" className={label}>{t.problem}*</label>
        <Select
          name="problem"
          options={problems}
          placeholder={t.selectPlaceholder}
          value={problem}
          onChange={(v) => {
            setProblem(v);
            if (checked) setErrors(readErrors(form.current!, v));
          }}
          invalid={!!err('problem')}
          describedBy={errId('problem')}
        />
        {err('problem') && <p id="contato-problem-error" className={errorText}>{err('problem')}</p>}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="contato-deadline" className={label}>{t.deadline}</label>
        <Select name="deadline" options={deadlines} placeholder={t.selectPlaceholder} value={deadline} onChange={setDeadline} />
      </div>

      <div className="flex flex-col gap-1 md:col-span-2">
        <label htmlFor="contato-message" className={label}>{t.message}*</label>
        <Textarea
          id="contato-message"
          name="message"
          required
          rows={4}
          placeholder={t.messagePlaceholder}
          aria-invalid={!!err('message') || undefined}
          aria-describedby={errId('message')}
          className={`${field} min-h-28 resize-none py-2 [field-sizing:fixed] md:min-h-[116px]`}
        />
        {err('message') && <p id="contato-message-error" className={errorText}>{err('message')}</p>}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-5 md:col-span-2">
        <div className="flex flex-col">
          <label className="type-body flex cursor-pointer items-center gap-3 text-muted-foreground">
            <Checkbox
              id="contato-consent"
              name="consent"
              required
              checked={consent}
              onCheckedChange={(v) => {
                setConsent(v === true);
                if (checked) setErrors(readErrors(form.current!, problem, v === true));
              }}
              aria-invalid={!!err('consent') || undefined}
              aria-describedby={errId('consent')}
              className="cursor-pointer border-foreground/40"
            />
            {/* shortcut: links the last 3 words ("política de privacidade"), true in pt/en/es; give the link its own string when copy moves to ui.json. */}
            <span>
              {t.consent.replace(/\s*\S+\s+\S+\s+\S+$/, ' ')}
              <a href={privacyHref} className="text-foreground underline underline-offset-4 hover:text-primary">
                {t.consent.match(/\S+\s+\S+\s+\S+$/)?.[0]}
              </a>
            </span>
          </label>
          {err('consent') && <p id="contato-consent-error" className={errorText}>{err('consent')}</p>}
        </div>
        <button type="submit" aria-busy={status === 'pending'} className={`${pillClass} shrink-0`}>
          {/* The label column slides to the current state (Metalab stacks Submit / Sending / Message received). */}
          <span aria-hidden="true" className="relative block h-[1.65em] overflow-hidden">
            <span
              className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] motion-reduce:transition-none"
              style={{ transform: `translateY(${-order.indexOf(status) * 1.65}em)` }}
            >
              {order.map((s) => (
                <span key={s} className="block h-[1.65em]">{labels[s]}</span>
              ))}
            </span>
          </span>
          <span className="sr-only">{labels[status]}</span>
        </button>
      </div>

      <div aria-live="polite" className="md:col-span-2 empty:hidden">
        {status === 'sent' && <p className="type-body text-primary">{t.success}</p>}
        {status === 'failed' && <p className="type-body">{withEmail(accessKey ? t.error : t.noKey, email)}</p>}
        {status === 'idle' && !accessKey && <p className="type-small text-muted-foreground">{withEmail(t.noKey, email)}</p>}
      </div>
    </form>
  );
}
