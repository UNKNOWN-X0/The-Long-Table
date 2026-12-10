import { useT } from '../../i18n/index.jsx';

export function PickedSoFar({ picks, onClear }) {
  const { t } = useT();
  if (picks.length === 0) return null;

  return (
    <section className="card wheel-history" aria-labelledby="wheel-history-title">
      <div className="wheel-head">
        <h2 className="settings-group-title" id="wheel-history-title">{t('wheel.historyTitle')}</h2>
        <button type="button" className="btn-link" onClick={onClear}>{t('wheel.clearHistory')}</button>
      </div>
      <ul className="break-anywhere">
        {picks.map((name, i) => <li key={i}>{name}</li>)}
      </ul>
    </section>
  );
}
