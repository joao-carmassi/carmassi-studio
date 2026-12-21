import type { Lang } from '@/i18n/routes';
import type { PrincipleCoverKind } from './PrincipleCover';

// Sobre "principios" copy. DRAFT (blueprint "sobre-principios", base: portfolio "Escopo combinado antes, link no ar e SEO desde o primeiro dia")
// — review with the client. Needs integrator: move into ui.{pt,en,es}.json (key `aboutPrinciples`).
export interface Principle {
  id: PrincipleCoverKind;
  title: string;
  text: string;
}

export const principlesCopy: Record<Lang, { eyebrow: string; title: string; items: Principle[]; cta: string }> = {
  "pt": {
    "eyebrow": "Quatro regras da casa",
    "title": "Como a gente trabalha",
    "items": [
      {
        "id": "problem",
        "title": "Problema primeiro, tecnologia depois",
        "text": "A gente começa por entender o que trava o seu negócio, não por escolher framework. A tecnologia entra só quando ela resolve esse problema."
      },
      {
        "id": "scope",
        "title": "Escopo e preço combinados antes",
        "text": "Você sabe o que vai receber, em quanto tempo e por quanto antes de a gente começar. Sem surpresa no meio do caminho."
      },
      {
        "id": "plain",
        "title": "Português claro, sem jargão",
        "text": "Se um termo técnico for necessário, a gente explica. Você precisa entender o que está contratando para decidir bem."
      },
      {
        "id": "measured",
        "title": "Medido: Core Web Vitals, Search Console, resultado",
        "text": "O site vai ao ar com as notas do Google medidas e o SEO ligado desde o primeiro dia. Depois do lançamento, a gente olha os números e ajusta."
      }
    ],
    "cta": "Conte seu problema"
  },
  "en": {
    "eyebrow": "Four house rules",
    "title": "How we work",
    "items": [
      {
        "id": "problem",
        "title": "Problem first, technology after",
        "text": "We start by understanding what is holding your business back, not by picking a framework. Technology comes in only when it solves that problem."
      },
      {
        "id": "scope",
        "title": "Scope and price agreed upfront",
        "text": "You know what you will get, how long it takes and what it costs before we start. No surprises along the way."
      },
      {
        "id": "plain",
        "title": "Plain language, no jargon",
        "text": "If a technical term is needed, we explain it. You have to understand what you are hiring to decide well."
      },
      {
        "id": "measured",
        "title": "Measured: Core Web Vitals, Search Console, results",
        "text": "The site goes live with Google scores measured and SEO on from day one. After launch, we look at the numbers and adjust."
      }
    ],
    "cta": "Tell us your problem"
  },
  "es": {
    "eyebrow": "Cuatro reglas de la casa",
    "title": "Cómo trabajamos",
    "items": [
      {
        "id": "problem",
        "title": "Primero el problema, después la tecnología",
        "text": "Empezamos por entender qué frena tu negocio, no por elegir un framework. La tecnología entra solo cuando resuelve ese problema."
      },
      {
        "id": "scope",
        "title": "Alcance y precio acordados antes",
        "text": "Sabes qué vas a recibir, en cuánto tiempo y por cuánto antes de empezar. Sin sorpresas en el camino."
      },
      {
        "id": "plain",
        "title": "Lenguaje claro, sin jerga",
        "text": "Si hace falta un término técnico, lo explicamos. Necesitas entender qué contratas para decidir bien."
      },
      {
        "id": "measured",
        "title": "Medido: Core Web Vitals, Search Console, resultados",
        "text": "El sitio sale al aire con las notas de Google medidas y el SEO activo desde el primer día. Después del lanzamiento, miramos los números y ajustamos."
      }
    ],
    "cta": "Cuéntanos tu problema"
  }
};
