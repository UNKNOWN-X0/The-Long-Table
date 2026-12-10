import { cleanEntries } from '../../games/wheel/core/index.js';
import { WHEEL_STORED_MAX } from '../../modes/local/storage.js';

/** Split a multiline paste into rows, keeping the rows outside the edited field. */
export function pasteRows(rows, index, start, end, text) {
  if (!/[\r\n]/.test(text)) return null;

  const row = rows[index];
  const lines = text.split(/\r\n|[\r\n\t]/);
  lines[0] = row.slice(0, start) + lines[0];
  lines[lines.length - 1] += row.slice(end);

  const cleaned = cleanEntries(lines);
  const capacity = WHEEL_STORED_MAX - rows.length + 1;
  const inserted = cleaned.slice(0, capacity);
  return {
    rows: [...rows.slice(0, index), ...inserted, ...rows.slice(index + 1)],
    dropped: cleaned.length - inserted.length,
  };
}
