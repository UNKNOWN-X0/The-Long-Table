/**
 * The 18+ mark on a pack meant for adult tables (#141, #149). A badge, so it
 * is seen, never a filter: nothing is hidden.
 */
import { useT } from '../../i18n/index.jsx';

export function AdultBadge() {
  const { t } = useT();
  return (
    <span className="tag pack-adult" title={t('library.adultTip')} aria-label={t('library.adult')}>
      18+
    </span>
  );
}
