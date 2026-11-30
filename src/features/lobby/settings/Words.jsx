/**
 * Which language the words come from, and which packs are in play.
 *
 * These two are the whole content of a round, so they carry the count of how
 * many words the table has left itself: a setting and its consequence in the
 * same place.
 */

import { PackFace } from '../../packs/PackFace.jsx';
import { AdultBadge } from '../../packs/AdultBadge.jsx';
import { Info } from '../../../ui/primitives/Info.jsx';
import { CheckIcon, PencilIcon, PlusIcon } from '../../../ui/icons/index.jsx';
import { OptionList } from '../../../ui/primitives/Choices.jsx';
import { WORD_LANGUAGES } from '../../../content/words/index.js';

export function WordLanguage({ t, config, onChange, disabled, seats, cap, blind, wordLang, packs, myPacks, packIds, allPacks, roles, words, togglePack, onEditPack, onBrowsePacks, customPacks }) {
  return (
    <div className="setting block">
      <div className="label">
        <b>
          {t('settings.wordLang')} <Info text={t('tip.wordLang')} />
        </b>
        <span>{t('settings.wordLangHint')}</span>
      </div>
      <WordLanguageList t={t} value={wordLang} disabled={disabled} onChange={(id) => onChange({ wordLang: id })} />
    </div>
  );
}

/** The word languages as rows: flag, own name, its name in the buttons' language. */
export function WordLanguageList({ t, value, onChange, disabled }) {
  return (
    <OptionList
      value={value}
      disabled={disabled}
      onChange={onChange}
      options={WORD_LANGUAGES.map((l) => ({
        value: l.id,
        icon: <span className="lang-flag" aria-hidden="true">{l.flag}</span>,
        label: <span lang={l.id}>{l.label}</span>,
        description: t(`language.${l.id}`),
      }))}
    />
  );
}

export function Packs({ t, config, onChange, disabled, seats, cap, blind, wordLang, packs, myPacks, packIds, allPacks, roles, words, togglePack, onEditPack, onBrowsePacks, customPacks }) {
  return (
    <div className="setting block">
      <div className="label">
        <b>
          {t('settings.packs')} <Info text={t('tip.packs')} />
        </b>
        <span>
          {allPacks
            ? t('settings.packsAll', { count: words })
            : t('settings.packsSome', { count: words })}
        </span>
      </div>
      <div className="pack-grid">
        {packs.map((pack) =>
          // A pack the table wrote keeps its pencil beside it, so the chip
          // that selects it and the button that opens it read as one thing
          // rather than as the same pack listed twice.
          pack.custom ? (
            <span className="pack-pair" key={pack.id}>
              <button
                className="pack own"
                aria-pressed={allPacks || packIds.includes(pack.id)}
                disabled={disabled}
                onClick={() => togglePack(pack.id)}
              >
                <PackFace pack={pack} size={16} />
                <span className="pack-name">
                  {pack.name}
                  {pack.adult && <AdultBadge />}
                </span>
                <span className="choice-check" aria-hidden="true">{(allPacks || packIds.includes(pack.id)) && <CheckIcon size={14} />}</span>
              </button>
              {onEditPack && (
                <button
                  className="pack-edit"
                  disabled={disabled}
                  aria-label={`${t('packs.edit')} — ${pack.name}`}
                  onClick={() => onEditPack(pack.id)}
                >
                  <PencilIcon size={14} />
                </button>
              )}
            </span>
          ) : (
            <button
              key={pack.id}
              className="pack"
              aria-pressed={allPacks || packIds.includes(pack.id)}
              disabled={disabled}
              onClick={() => togglePack(pack.id)}
            >
              <PackFace pack={pack} size={16} />
              <span className="pack-name">
                  {pack.name}
                  {pack.adult && <AdultBadge />}
                </span>
              <span className="choice-check" aria-hidden="true">{(allPacks || packIds.includes(pack.id)) && <CheckIcon size={14} />}</span>
            </button>
          ),
        )}
      </div>

      {onEditPack && (
        <div className="row wrap pack-actions">
          <button className="btn sm grow" disabled={disabled} onClick={() => onEditPack(null)}>
            <PlusIcon size={16} /> {t('packs.add')}
          </button>
          {/* Twelve taps to turn the other packs off is not a setting, it
              is a chore — and "tonight we play only our words" is the
              whole reason somebody wrote a pack. */}
          {myPacks.length > 0 && (
            <button
              className="btn sm ghost"
              disabled={disabled}
              onClick={() => onChange({ packIds: myPacks.map((pack) => pack.id) })}
            >
              {t('packs.only')}
            </button>
          )}
        </div>
      )}

      {/* A chip says a pack's name. Somebody wondering whether the word
          they are about to deal is in it needs to open the pack. */}
      {onBrowsePacks && (
        <button className="btn-link" onClick={onBrowsePacks}>
          {t('library.open')}
        </button>
      )}
    </div>
  );
}
