import everneedShot from '../worlds/everneed/real-home.png';
import playerShot1 from '../worlds/player/shot-1.webp';
import playerShot2 from '../worlds/player/shot-2.webp';
import playerShot3 from '../worlds/player/shot-3.webp';
import playerShot4 from '../worlds/player/shot-4.webp';
/** Real screenshots only. Apps absent here have emulator
 *  screenshots pending — labelled as such, never faked. */
export const shotsBySlug: Record<string, string[]> = {
  everneed: [everneedShot],
  player: [playerShot1, playerShot2, playerShot3, playerShot4],
};
