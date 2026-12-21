// Section copy per locale. draft: titles to review with the client (blueprint).
import type { Lang } from '@/i18n/routes';

export const copy: Record<Lang, { title: string; intro: string; ghost: string }> = {
  pt: { title: 'Quanto custa, quanto demora e outras dúvidas', intro: 'Respostas curtas, sem rodeio. Não achou a sua? Fale com a gente.', ghost: 'DÚVIDAS' },
  en: { title: 'Cost, timing and other questions', intro: "Short, straight answers. Can't find yours? Talk to us.", ghost: 'FAQ' },
  es: { title: 'Cuánto cuesta, cuánto tarda y otras dudas', intro: 'Respuestas cortas y directas. ¿No encuentras la tuya? Escríbenos.', ghost: 'DUDAS' },
};
