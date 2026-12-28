// "SEO local e Perfil da Empresa no Google" (seo): remocn ride-tracking. Someone searches "pousada perto de mim", the
// pousada's pin drops on the map with its Google profile in the sheet, the route draws and the guest drives there;
// the headline beside the phone goes search -> on the map -> at your door. Fades out at the end to loop.
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { RideTracking, type RideMapNames, type RideTrackingText } from '@/components/remocn/ride-tracking';
import { color, font } from './theme';
import type { VideoModule } from './types';

interface Labels {
  lines: [string, string, string];
  /** Part of the second line drawn in violet, with the pin: being on the map. */
  pop: string;
  name: string;
  arrivedTitle: string;
  text: RideTrackingText;
  rating: string;
  meta: string;
  actions: [string, string, string];
  map: RideMapNames;
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    lines: ['“Pousada perto de mim”', 'Você aparece no mapa.', 'E o hóspede chega.'],
    pop: 'no mapa',
    name: 'Pousada na Serra',
    arrivedTitle: 'Você chegou',
    text: {
      caption: 'Google Maps · 1,2 km',
      arrivedCaption: '★ 4,9 · 128 avaliações',
      onTheWay: 'Rota até a pousada',
      arriving: '{pickup} · aberto agora',
      arrivedSub: 'Check-in até as 22h',
      pinArrived: 'Você chegou',
      min: 'min',
    },
    rating: '★ 4,9 · 128 avaliações',
    meta: 'Pousada · R. do Lago, 214',
    actions: ['Ligar', 'Como chegar', 'Site'],
    map: {
      streets: ['Av. da Serra', 'R. das Hortênsias', 'R. do Lago', 'Av. Central', 'R. dos Pinheiros', 'R. da Matriz'],
      pois: ['Biblioteca', 'Café do Largo', 'Academia', 'Mercado', 'Mirante'],
      park: 'Praça da Matriz',
      river: 'Rio Claro',
    },
  },
  en: {
    lines: ['“Guesthouse near me”', 'You show up on the map.', 'And the guest arrives.'],
    pop: 'on the map',
    name: 'Mountain Guesthouse',
    arrivedTitle: 'You have arrived',
    text: {
      caption: 'Google Maps · 0.7 mi',
      arrivedCaption: '★ 4.9 · 128 reviews',
      onTheWay: 'On your way',
      arriving: '{pickup} · open now',
      arrivedSub: 'Check-in until 10 pm',
      pinArrived: 'You have arrived',
      min: 'min',
    },
    rating: '★ 4.9 · 128 reviews',
    meta: 'Guesthouse · 214 Lake St',
    actions: ['Call', 'Directions', 'Website'],
    map: {
      streets: ['Ridge Ave', 'Hydrangea St', 'Lake St', 'Main Ave', 'Pine St', 'Church St'],
      pois: ['Library', 'Corner Café', 'Gym', 'Market', 'Lookout'],
      park: 'Town Square',
      river: 'Clear River',
    },
  },
  es: {
    lines: ['“Posada cerca de mí”', 'Apareces en el mapa.', 'Y el huésped llega.'],
    pop: 'en el mapa',
    name: 'Posada en la Sierra',
    arrivedTitle: 'Has llegado',
    text: {
      caption: 'Google Maps · 1,2 km',
      arrivedCaption: '★ 4,9 · 128 reseñas',
      onTheWay: 'Ruta a la posada',
      arriving: '{pickup} · abierto ahora',
      arrivedSub: 'Check-in hasta las 22 h',
      pinArrived: 'Has llegado',
      min: 'min',
    },
    rating: '★ 4,9 · 128 reseñas',
    meta: 'Posada · C. del Lago, 214',
    actions: ['Llamar', 'Cómo llegar', 'Sitio'],
    map: {
      streets: ['Av. de la Sierra', 'C. de las Hortensias', 'C. del Lago', 'Av. Central', 'C. de los Pinos', 'C. de la Iglesia'],
      pois: ['Biblioteca', 'Café de la Plaza', 'Gimnasio', 'Mercado', 'Mirador'],
      park: 'Plaza Mayor',
      river: 'Río Claro',
    },
  },
};

const DURATION = 240;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** The business's Google profile in the sheet: name, rating, category and the three actions. */
function Profile({ l }: { l: Labels }) {
  const chip = { flex: 1, height: 46, borderRadius: 23, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 600 } as const;
  return (
    <div style={{ fontFamily: font.body, color: color.paper }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 52, height: 52, borderRadius: 14, background: `linear-gradient(160deg, ${color.moss}, ${color.limeDeep})`, flexShrink: 0 }} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 17, fontWeight: 600, whiteSpace: 'nowrap' }}>{l.rating}</div>
          <div style={{ fontSize: 13, color: color.muted, marginTop: 3, whiteSpace: 'nowrap' }}>{l.meta}</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 22 }}>
        <div style={{ ...chip, background: 'rgba(241,245,234,0.07)' }}>{l.actions[0]}</div>
        <div style={{ ...chip, flex: 1.5, background: color.lime, color: color.graphite }}>{l.actions[1]}</div>
        <div style={{ ...chip, background: 'rgba(241,245,234,0.07)' }}>{l.actions[2]}</div>
      </div>
    </div>
  );
}

function Local({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  // The scene starts empty (phone below the frame, no copy), so fading the end out closes the loop.
  const out = interpolate(f, [DURATION - 22, DURATION - 4], [1, 0], clamp);
  const [before, after] = l.lines[1].split(l.pop);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <RideTracking
        theme="dark"
        background="transparent"
        accent={color.lime}
        // The video's one violet moment (.ylp/pop-color.md): the business's own pin on the map, and "no mapa" above.
        pinColor={color.pop}
        ink={color.paper}
        fontFamily={font.body}
        lines={[
          l.lines[0],
          <>
            {before}
            <span style={{ color: color.pop }}>{l.pop}</span>
            {after}
          </>,
          l.lines[2],
        ]}
        pickup={l.name}
        arrivedTitle={l.arrivedTitle}
        eta={4}
        drive={100}
        text={l.text}
        mapNames={l.map}
        profile={<Profile l={l} />}
      />
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Local, durationInFrames: DURATION, still: 200, labels };
export default video;
