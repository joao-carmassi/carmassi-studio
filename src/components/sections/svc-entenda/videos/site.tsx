// "Contato a um toque" (web): remocn calendar-booking. A clinic's booking card: the cursor picks a day, a time and
// Confirm, and the card turns into the WhatsApp message that arrives ready (day, time, reason); headline above it.
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CalendarBooking } from '@/components/remocn/calendar-booking';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  /** Headline above the card; it must end with `accent` (set in violet pop). */
  label: string;
  accent: string;
  host: string;
  initials: string;
  title: string;
  description: string;
  month: string;
  weekdays: string[];
  slots: string[];
  pick: string;
  confirm: string;
  /** Line beside the check once the message is sent. */
  sent: string;
  /** The ready message; `{day}` is the weekday name. */
  message: string;
  /** Long weekday names, Sunday first. */
  days: string[];
  time: string;
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    label: 'Marcou a hora. Chegou no WhatsApp.',
    accent: 'WhatsApp.',
    host: 'Dra. Lúcia Prado',
    initials: 'LP',
    title: 'Consulta de avaliação',
    description: 'Escolha o dia e o horário. A mensagem sai pronta no WhatsApp.',
    month: 'Junho',
    weekdays: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    slots: ['08:00', '08:30', '09:00', '10:30', '11:00', '14:00', '15:30'],
    pick: '10:30',
    confirm: 'Agendar',
    sent: 'WhatsApp · Dra. Lúcia Prado',
    message: 'Olá! Quero agendar a consulta de avaliação: {day}, 18/06, às 10:30.',
    days: ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'],
    time: '10:30',
  },
  en: {
    label: 'Pick a time. It lands in WhatsApp.',
    accent: 'WhatsApp.',
    host: 'Dr. Lucy Prado',
    initials: 'LP',
    title: 'First consultation',
    description: 'Pick a day and a time. The message goes out ready on WhatsApp.',
    month: 'June',
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['8:00am', '8:30am', '9:00am', '10:30am', '11:00am', '2:00pm', '3:30pm'],
    pick: '10:30am',
    confirm: 'Book',
    sent: 'WhatsApp · Dr. Lucy Prado',
    message: 'Hi! I’d like to book a first consultation: {day}, June 18, at 10:30am.',
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    time: '10:30',
  },
  es: {
    label: 'Eligió la hora. Llegó a WhatsApp.',
    accent: 'WhatsApp.',
    host: 'Dra. Lucía Prado',
    initials: 'LP',
    title: 'Consulta de valoración',
    description: 'Elige el día y la hora. El mensaje sale listo en WhatsApp.',
    month: 'Junio',
    weekdays: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
    slots: ['08:00', '08:30', '09:00', '10:30', '11:00', '14:00', '15:30'],
    pick: '10:30',
    confirm: 'Reservar',
    sent: 'WhatsApp · Dra. Lucía Prado',
    message: '¡Hola! Quiero reservar una consulta de valoración: {day} 18/06, a las 10:30.',
    days: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
    time: '10:30',
  },
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const DURATION = 180;
const OUT = [DURATION - 16, DURATION - 1]; // frames: the card fades out so frame 0 (no card) follows seamlessly

/** The success view: the WhatsApp message, ready, rising in as a sent bubble. `f` counts from the success start. */
function Sent({ l, f, weekday }: { l: Labels; f: number; weekday: number }) {
  const head = interpolate(f, [2, 12], [0, 1], clamp);
  const tick = interpolate(f, [6, 16], [0, 1], clamp);
  const bubble = interpolate(f, [8, 22], [0, 1], clamp);
  const read = interpolate(f, [26, 32], [0, 1], clamp);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', fontFamily: font.body, color: color.paper }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: head }}>
        <div style={{ width: 48, height: 48, borderRadius: 24, background: color.moss, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width={26} height={26} viewBox="0 0 24 24" aria-hidden>
            <path d="M6 12.5l4 4 8-9" fill="none" stroke={color.lime} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={20} strokeDashoffset={20 * (1 - tick)} />
          </svg>
        </div>
        <span style={{ fontSize: 22, color: color.muted }}>{l.sent}</span>
      </div>
      <div
        style={{
          marginTop: 'auto',
          alignSelf: 'flex-end',
          maxWidth: 470,
          background: color.moss,
          borderRadius: '22px 22px 6px 22px',
          padding: '20px 24px 14px',
          opacity: bubble,
          transform: `translateY(${(1 - bubble) * 24}px) scale(${0.94 + 0.06 * bubble})`,
          transformOrigin: '100% 100%',
        }}
      >
        <div style={{ fontSize: 28, lineHeight: 1.3 }}>{l.message.replace('{day}', l.days[weekday])}</div>
        <div style={{ marginTop: 8, textAlign: 'right', fontSize: 17, color: color.muted }}>
          {l.time}{' '}
          <span style={{ color: read > 0.5 ? color.lime : color.muted, fontWeight: 600 }}>✓✓</span>
        </div>
      </div>
    </div>
  );
}

function Site({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  const head = l.label.slice(0, l.label.length - l.accent.length);
  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: font.heading,
          fontWeight: 800,
          fontSize: 60,
          lineHeight: 1.1,
          letterSpacing: '-0.03em',
          color: color.paper,
          whiteSpace: 'nowrap',
        }}
      >
        {head}
        <span style={{ color: color.pop }}>{l.accent}</span>
      </div>
      <AbsoluteFill style={{ transform: 'translateY(48px)', opacity: interpolate(f, OUT, [1, 0], clamp) }}>
        <CalendarBooking
          theme="dark"
          background="transparent"
          accent={color.lime}
          ink={color.paper}
          fontFamily={font.body}
          scale={0.95}
          host={{ name: l.host, initials: l.initials }}
          event={{
            title: l.title,
            description: l.description,
            durations: ['30m'],
            duration: 0,
            location: undefined,
            timezone: undefined,
            month: l.month,
            year: 2026,
            firstWeekday: 1,
            daysInMonth: 30,
            firstAvailable: 9,
          }}
          weekdays={l.weekdays}
          slots={l.slots}
          pick={l.pick}
          day={18}
          confirmLabel={l.confirm}
          success={({ frame, weekday }) => <Sent l={l} f={frame} weekday={weekday} />}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Site, durationInFrames: DURATION, still: 150, labels };
export default video;
