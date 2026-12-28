// "Palavras-chave e otimização das páginas" (seo): remocn query-cascade. What a guesthouse's customers type scrolls
// by and stops on one search; it becomes a search field, the term lights up, Enter, and the answer lands with the
// page made for that search under it: its own address, title and description, as Google shows it.
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { QueryCascade } from '@/components/remocn/query-cascade';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  /** Other searches in the scrolling list (dimmed). */
  queries: string[];
  /** The search the list stops on; it must contain `term`. */
  hero: string;
  term: string;
  /** Headline after Enter: `answerBefore term answerAfter`. */
  answerBefore: string;
  answerAfter: string;
  site: string;
  /** Address of the page made for this search. */
  url: string;
  title: string;
  description: string;
  /** One-line rule under the result. */
  tag: string;
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    queries: [
      'restaurante aberto agora',
      'dentista perto de mim',
      'pousada com piscina aquecida',
      'almoço executivo no centro',
      'fisioterapia para coluna',
      'pousada que aceita pet',
      'pizzaria com entrega',
      'psicóloga online',
      'café colonial na serra',
      'sistema de agendamento',
      'pousada com lareira barata',
      'restaurante para aniversário',
      'clínica com estacionamento',
      'chalé para casal',
      'jantar romântico na serra',
      'ortodontista aos sábados',
      'pousada com café da manhã',
      'onde comer na serra',
      'consulta nutricionista',
      'pousada com lareira e hidro',
    ],
    hero: 'pousada com lareira na serra',
    term: 'pousada com lareira',
    answerBefore: 'Sua',
    answerAfter: 'aparece.',
    site: 'Pousada na Serra',
    url: 'seunegocio.com.br › quartos-com-lareira',
    title: 'Quartos com lareira · Pousada na Serra',
    description: 'Suítes com lareira e café colonial, a 15 min do centro. Reserve direto pelo WhatsApp.',
    tag: 'Uma busca, uma página.',
  },
  en: {
    queries: [
      'restaurant open now',
      'dentist near me',
      'inn with a heated pool',
      'lunch special downtown',
      'physical therapy for back pain',
      'pet friendly inn',
      'pizza delivery',
      'online therapist',
      'afternoon tea in the mountains',
      'booking software',
      'cheap inn with a fireplace',
      'restaurant for a birthday',
      'clinic with parking',
      'cabin for two',
      'romantic dinner in the mountains',
      'orthodontist open saturday',
      'inn with breakfast',
      'where to eat in the mountains',
      'nutritionist appointment',
      'inn with a fireplace and hot tub',
    ],
    hero: 'inn with a fireplace nearby',
    term: 'inn with a fireplace',
    answerBefore: 'Your',
    answerAfter: 'shows up.',
    site: 'Mountain Guesthouse',
    url: 'yourbusiness.com › fireplace-rooms',
    title: 'Fireplace Rooms · Mountain Guesthouse',
    description: 'Suites with a fireplace and a farm breakfast, 15 min from downtown. Book direct on WhatsApp.',
    tag: 'One search, one page.',
  },
  es: {
    queries: [
      'restaurante abierto ahora',
      'dentista cerca de mí',
      'posada con piscina climatizada',
      'menú del día en el centro',
      'fisioterapia para la espalda',
      'posada que acepta mascotas',
      'pizzería a domicilio',
      'psicóloga en línea',
      'desayuno de campo en la sierra',
      'sistema de reservas',
      'posada con chimenea barata',
      'restaurante para cumpleaños',
      'clínica con estacionamiento',
      'cabaña para pareja',
      'cena romántica en la sierra',
      'ortodoncista los sábados',
      'posada con desayuno',
      'dónde comer en la sierra',
      'cita con nutricionista',
      'posada con chimenea y jacuzzi',
    ],
    hero: 'posada con chimenea cerca',
    term: 'posada con chimenea',
    answerBefore: 'Tu',
    answerAfter: 'aparece.',
    site: 'Posada en la Sierra',
    url: 'tunegocio.com › habitaciones-con-chimenea',
    title: 'Cuartos con chimenea · Posada en la Sierra',
    description: 'Suites con chimenea y desayuno de campo, a 15 min del centro. Reserva directo por WhatsApp.',
    tag: 'Una búsqueda, una página.',
  },
};

const DURATION = 210;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** The page made for the search, as a search result; shown in the scene's logo slot under the answer. */
function Result({ l }: { l: Labels }) {
  return (
    <div style={{ width: 820, fontFamily: font.body, color: color.paper }}>
      <div
        style={{
          background: color.graphite2,
          border: `1px solid ${color.border}`,
          borderRadius: 20,
          padding: '20px 28px 24px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ width: 30, height: 30, borderRadius: 99, background: color.moss, flexShrink: 0 }} />
          <div style={{ lineHeight: 1.25 }}>
            <div style={{ fontSize: 19, fontWeight: 500 }}>{l.site}</div>
            <div style={{ fontSize: 17, color: color.muted }}>{l.url}</div>
          </div>
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: font.heading,
            fontWeight: 500,
            fontSize: 32,
            letterSpacing: '-0.03em',
            color: color.lime,
            whiteSpace: 'nowrap',
          }}
        >
          {l.title}
        </div>
        <div style={{ marginTop: 6, fontSize: 19, lineHeight: 1.4, color: color.muted, textWrap: 'balance' }}>{l.description}</div>
      </div>
      <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 22, fontWeight: 500 }}>
        {/* The page's only violet mark (.ylp/pop-color.md). */}
        <span style={{ width: 10, height: 10, borderRadius: 99, background: color.pop }} />
        {l.tag}
      </div>
    </div>
  );
}

function Serp({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  // Loop seam: fade in over the first frames, out over the last ones, so the end meets the start.
  const opacity = interpolate(f, [0, 8, DURATION - 18, DURATION - 1], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity, transform: 'translateY(-40px)' }}>
      <QueryCascade
        theme="dark"
        background="transparent"
        accent={color.lime}
        ink={color.paper}
        fontFamily={font.body}
        queries={l.queries}
        hero={l.hero}
        term={l.term}
        answerBefore={l.answerBefore}
        answerAfter={l.answerAfter}
        logo={<Result l={l} />}
      />
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Serp, durationInFrames: DURATION, still: 180, labels };
export default video;
