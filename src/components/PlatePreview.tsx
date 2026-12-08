import type { Lot } from '../types';

export function PlatePreview({ lot }: { lot: Lot }) {
  const preview = lot.image.replace('/images/', '/images/previews/').replace(/\.[^.]+$/, '.jpg');
  return <img src={preview} alt={lot.imageAlt} loading="lazy" decoding="async" />;
}
