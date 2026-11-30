/**
 * Picking a face for something a table made, a word pack or a role: a bar of
 * emoji and a bar of Lucide icons, 52px tiles, three rows of five each.
 * Picking one clears the other, since a thing shows one face.
 */

export function FacePicker({ emojis, icons, emoji, icon, onEmoji, onIcon, emojiLabel, iconLabel }) {
  return (
    <>
      <span className="field-label">{emojiLabel}</span>
      <div className="emoji-grid">
        {emojis.map((option) => (
          <button
            key={option}
            type="button"
            className="emoji-pick"
            aria-pressed={!icon && emoji === option}
            aria-label={option}
            onClick={() => onEmoji(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <span className="field-label">{iconLabel}</span>
      <div className="emoji-grid">
        {Object.entries(icons).map(([name, Drawn]) => (
          <button
            key={name}
            type="button"
            className="emoji-pick face-icon-pick"
            aria-pressed={icon === name}
            aria-label={name.replace(/-/g, ' ')}
            onClick={() => onIcon(name)}
          >
            <Drawn size={22} />
          </button>
        ))}
      </div>
    </>
  );
}
