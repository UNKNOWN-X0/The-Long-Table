/**
 * Each game's mark. A catalog entry (./index.js) is plain data; its picture
 * lives here, so the library, How it works and the pack library draw the
 * same one.
 */

import { FerrisWheelIcon, GamesIcon, ImposterMark } from '../ui/icons/index.jsx';

/** The Random Wheel's mark: Lucide's ferris wheel (a wheel on its stand), still. */
const WheelMark = ({ size }) => <FerrisWheelIcon size={size} />;

const MARKS = { imposter: ImposterMark, wheel: WheelMark };

/** A game's mark, or the plain games icon for one without its own yet. */
export function GameMark({ id, size = 24 }) {
  const Mark = MARKS[id];
  return Mark ? <Mark size={size} animated={false} /> : <GamesIcon size={size} />;
}
