// "Código no seu repositório, com handoff" (apps): remocn pr-merge. Our pull request into the client's own repo runs its
// checks (tests, build, accessibility, docs), the client's dev approves, the cursor merges, and the PR turns merged.
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { PrMerge, type PrMergeCopy } from '@/components/remocn/pr-merge';
import { color } from './theme';
import type { VideoModule } from './types';

interface Labels {
  repo: string;
  /** Headline beside the card. */
  title: string;
  branch: string;
  reviewer: string;
  checks: { name: string; workflow: string; seconds: number }[];
  mergeLabel: string;
  confirmLabel: string;
  copy: Partial<PrMergeCopy>;
}

const labels: Record<'pt' | 'en' | 'es', Labels> = {
  pt: {
    repo: 'pousada-serra/reservas',
    title: 'Tudo no seu repositório.',
    branch: 'entrega/final',
    reviewer: 'marina',
    checks: [
      { name: 'testes', workflow: 'ci', seconds: 18 },
      { name: 'compilação', workflow: 'ci', seconds: 41 },
      { name: 'acessibilidade', workflow: 'ci', seconds: 27 },
      { name: 'README', workflow: 'docs', seconds: 6 },
    ],
    mergeLabel: 'Mesclar',
    confirmLabel: 'Confirmar',
    copy: {
      open: 'Aberto',
      merged: 'Mesclado',
      wantsToMerge: '{author} quer mesclar {commits} commits',
      mergedCommits: '{author} mesclou {commits} commits',
      files: '23 arquivos',
      commitsCount: '{commits} commits',
      approved: 'aprovou as mudanças',
      ago: '18 min',
      checksSome: '{passed} de {n} verificações ok',
      checksAll: 'Todas as {n} verificações ok',
      checksDone: '{n} verificações ok',
      noConflicts: 'Sem conflitos',
      running: 'rodando',
      queued: 'na fila',
      squash: '{commits} commits para {base}',
      mergeInto: 'Mesclar em {base}?',
      cancel: 'Cancelar',
      merging: 'Mesclando',
      mergedInto: 'Mesclado em {base}',
      justNow: 'agora',
      deleteBranch: 'Excluir branch',
      locale: 'pt-BR',
    },
  },
  en: {
    repo: 'mountain-inn/bookings',
    title: 'All in your repository.',
    branch: 'handoff/final',
    reviewer: 'marina',
    checks: [
      { name: 'tests', workflow: 'ci', seconds: 18 },
      { name: 'build', workflow: 'ci', seconds: 41 },
      { name: 'accessibility', workflow: 'ci', seconds: 27 },
      { name: 'README', workflow: 'docs', seconds: 6 },
    ],
    mergeLabel: 'Merge',
    confirmLabel: 'Confirm',
    copy: {
      wantsToMerge: '{author} wants to merge {commits} commits',
      checksSome: '{passed} of {n} checks passed',
      noConflicts: 'No conflicts',
      squash: '{commits} commits into {base}',
    },
  },
  es: {
    repo: 'posada-sierra/reservas',
    title: 'Todo en tu repositorio.',
    branch: 'entrega/final',
    reviewer: 'marina',
    checks: [
      { name: 'pruebas', workflow: 'ci', seconds: 18 },
      { name: 'compilación', workflow: 'ci', seconds: 41 },
      { name: 'accesibilidad', workflow: 'ci', seconds: 27 },
      { name: 'README', workflow: 'docs', seconds: 6 },
    ],
    mergeLabel: 'Fusionar',
    confirmLabel: 'Confirmar',
    copy: {
      open: 'Abierto',
      merged: 'Fusionado',
      wantsToMerge: '{author} quiere fusionar {commits} commits',
      mergedCommits: '{author} fusionó {commits} commits',
      files: '23 archivos',
      commitsCount: '{commits} commits',
      approved: 'aprobó los cambios',
      ago: '18 min',
      checksSome: '{passed} de {n} verificaciones ok',
      checksAll: 'Las {n} verificaciones ok',
      checksDone: '{n} verificaciones ok',
      noConflicts: 'Sin conflictos',
      running: 'en curso',
      queued: 'en cola',
      squash: '{commits} commits a {base}',
      mergeInto: '¿Fusionar en {base}?',
      cancel: 'Cancelar',
      merging: 'Fusionando',
      mergedInto: 'Fusionado en {base}',
      justNow: 'ahora',
      deleteBranch: 'Borrar rama',
      locale: 'es-ES',
    },
  },
};

const DURATION = 210;

function Repo({ labels: l }: { labels: Labels }) {
  const f = useCurrentFrame();
  // The scene settles merged by ~180; fade it out so the loop restarts from the empty first frame.
  const out = interpolate(f, [DURATION - 16, DURATION - 1], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <PrMerge
        theme="dark"
        background="transparent"
        accent={color.lime}
        // violet pop: the final state, merged into the client's repo
        mergedColor={color.pop}
        ink={color.paper}
        repo={l.repo}
        title={l.title}
        number={42}
        author="carmassi"
        reviewer={l.reviewer}
        branch={l.branch}
        base="main"
        commits={12}
        additions={3480}
        deletions={0}
        mergeSha="9c41e7a"
        checks={l.checks}
        mergeLabel={l.mergeLabel}
        confirmLabel={l.confirmLabel}
        copy={l.copy}
      />
    </AbsoluteFill>
  );
}

const video: VideoModule<Labels> = { component: Repo, durationInFrames: DURATION, still: 182, labels };
export default video;
