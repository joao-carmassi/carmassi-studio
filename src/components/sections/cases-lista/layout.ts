// Clay /work grid rhythm, repeating every 6 covers: wide (left) · pair · wide (right) · pair.
// A pair item left alone at the end becomes a right-hand wide so the grid never ends on a half row.
export type Shape = 'wide-l' | 'wide-r' | 'pair-l' | 'pair-r';

export const shapes = (n: number): Shape[] =>
  Array.from({ length: n }, (_, i) => {
    const m = i % 6;
    if (m === 0) return 'wide-l';
    if (m === 3) return 'wide-r';
    if (m === 1 || m === 4) return i === n - 1 ? 'wide-r' : 'pair-l';
    return 'pair-r';
  });

// self-check: 8 covers = L, pair, R, pair, L, lone pair -> R
if (import.meta.env.DEV && shapes(8).join() !== 'wide-l,pair-l,pair-r,wide-r,pair-l,pair-r,wide-l,wide-r') throw new Error('cases-lista shapes() broke');
