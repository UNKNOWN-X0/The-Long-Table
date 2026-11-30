/**
 * A pack's face: the Lucide icon a table picked for it, or its emoji.
 */
import { PACK_ICONS } from '../../ui/icons/packIcons.jsx';

export function PackFace({ pack, size = 18, className = 'pack-emoji' }) {
  const Drawn = PACK_ICONS[pack?.icon];
  if (Drawn) return <span className={`${className} pack-face-icon`} aria-hidden="true"><Drawn size={size} /></span>;
  return <span className={className} aria-hidden="true">{pack?.emoji}</span>;
}
