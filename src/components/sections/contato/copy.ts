import type { Lang } from '@/i18n/routes';

// DRAFT (blueprint "contato" + "contato, variante page"). Section-local until the integrator moves it to
// ui.{lang}.json (suggested key `contactSection`): the i18n files are read-only for section agents.
// Field labels, options, submit/pending/success/error already live in ui.*.json (`contact`, `footer`).
export type ContactCopy = {
  title: string;
  paragraphs: string[];
  /** The reply promise inside `paragraphs`, shown in violet (pop): the one thing to remember here. */
  promise: string;
  emailLead: string;
  ghost: string;
  nextTitle: string;
  next: string[];
  faqLink: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  selectPlaceholder: string;
  clearLabel: string;
  errors: { name: string; email: string; emailFormat: string; problem: string; message: string; consent: string };
  invalidLabel: string;
  errorLabel: string;
  successLabel: string;
  noKey: string;
  socialTitle: string;
  clockLabel: string;
};

export const copy: Record<Lang, ContactCopy> = {
  pt: {
    title: 'Conte seu problema.',
    paragraphs: [
      'Não sabe por onde começar? Tudo bem.',
      'Conte o que está travando: o site que não aparece, as reservas que se perdem, o produto sem interface. Diga o prazo, se tiver.',
      'Lemos tudo e respondemos em até 1 dia útil.',
    ],
    promise: '1 dia útil',
    emailLead: 'Ou escreva direto para',
    ghost: 'OI.',
    nextTitle: 'O que acontece depois',
    next: [
      'Lemos e respondemos em até 1 dia útil.',
      'Conversa de 20 min, por vídeo ou WhatsApp.',
      'Plano e orçamento em até 3 dias.',
    ],
    faqLink: 'Dúvidas? Veja as perguntas frequentes',
    namePlaceholder: 'Seu nome',
    emailPlaceholder: 'voce@empresa.com',
    selectPlaceholder: 'Escolha um',
    clearLabel: 'Limpar',
    errors: {
      name: 'Diga seu nome.',
      email: 'Diga seu e-mail.',
      emailFormat: 'Esse e-mail parece incompleto.',
      problem: 'Escolha o problema.',
      message: 'Conte um pouco do problema.',
      consent: 'Precisamos do seu ok para guardar a mensagem.',
    },
    invalidLabel: 'Confira os campos',
    errorLabel: 'Não foi, tentar de novo',
    successLabel: 'Recebido',
    noKey: 'O formulário ainda não está ligado. Escreva direto para {email} ou chame no WhatsApp.',
    socialTitle: 'Redes',
    clockLabel: 'Hora local no estúdio',
  },
  en: {
    title: 'Tell us your problem.',
    paragraphs: [
      'Not sure where to start? That is fine.',
      'Tell us what is stuck: the site nobody finds, the bookings that get lost, the product with no interface. Give us the deadline, if you have one.',
      'We read everything and reply within 1 business day.',
    ],
    promise: '1 business day',
    emailLead: 'Or write straight to',
    ghost: 'HI.',
    nextTitle: 'What happens next',
    next: [
      'We read it and reply within 1 business day.',
      'A 20-minute call, on video or WhatsApp.',
      'Plan and quote within 3 days.',
    ],
    faqLink: 'Questions? See the FAQ',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'you@company.com',
    selectPlaceholder: 'Pick one',
    clearLabel: 'Clear',
    errors: {
      name: 'Tell us your name.',
      email: 'Tell us your e-mail.',
      emailFormat: 'That e-mail looks incomplete.',
      problem: 'Pick the problem.',
      message: 'Tell us a bit about the problem.',
      consent: 'We need your ok to keep the message.',
    },
    invalidLabel: 'Check the fields',
    errorLabel: 'Not sent, try again',
    successLabel: 'Received',
    noKey: 'The form is not connected yet. Write to {email} or message us on WhatsApp.',
    socialTitle: 'Social',
    clockLabel: 'Local time at the studio',
  },
  es: {
    title: 'Cuéntanos tu problema.',
    paragraphs: [
      '¿No sabes por dónde empezar? Está bien.',
      'Cuéntanos qué está trabado: el sitio que nadie encuentra, las reservas que se pierden, el producto sin interfaz. Dinos el plazo, si lo tienes.',
      'Leemos todo y respondemos en hasta 1 día hábil.',
    ],
    promise: '1 día hábil',
    emailLead: 'O escribe directo a',
    ghost: 'HOLA.',
    nextTitle: 'Qué pasa después',
    next: [
      'Leemos y respondemos en hasta 1 día hábil.',
      'Charla de 20 min, por video o WhatsApp.',
      'Plan y presupuesto en hasta 3 días.',
    ],
    faqLink: '¿Dudas? Mira las preguntas frecuentes',
    namePlaceholder: 'Tu nombre',
    emailPlaceholder: 'tu@empresa.com',
    selectPlaceholder: 'Elige uno',
    clearLabel: 'Borrar',
    errors: {
      name: 'Dinos tu nombre.',
      email: 'Dinos tu e-mail.',
      emailFormat: 'Ese e-mail parece incompleto.',
      problem: 'Elige el problema.',
      message: 'Cuéntanos un poco del problema.',
      consent: 'Necesitamos tu ok para guardar el mensaje.',
    },
    invalidLabel: 'Revisa los campos',
    errorLabel: 'No se envió, reintentar',
    successLabel: 'Recibido',
    noKey: 'El formulario aún no está conectado. Escribe a {email} o escríbenos por WhatsApp.',
    socialTitle: 'Redes',
    clockLabel: 'Hora local en el estudio',
  },
};

// DRAFT — confirmar com o cliente: personal profiles from the portfolio; the studio may get its own.
export const socials = [
  { label: 'GitHub', href: 'https://github.com/joao-carmassi' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joao-carmassi' },
  { label: 'Instagram', href: 'https://www.instagram.com/joao_carmassi' },
];
