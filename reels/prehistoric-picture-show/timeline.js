// Beats for "The Prehistoric Picture Show: Hatzegopteryx" (treatment: reels/prehistoric-picture-show/TREATMENT.md).
// Times are reel seconds, read off the whisper word times in vo-timing.json.

// scene cuts (each card starts ~0.15 s before its line) and how it comes in
export const CUTS = [
  { at: 0, scene: 'title', in: 'cut' },
  { at: 5.2, scene: 'studio', in: 'wipe' },
  { at: 11.6, scene: 'fossils', in: 'iris' },
  { at: 16.6, scene: 'numbers', in: 'wipe' },
  { at: 22.0, scene: 'skulls', in: 'iris' },
  { at: 30.45, scene: 'neck', in: 'wipe' },
  { at: 36.2, scene: 'island', in: 'zip' },
  { at: 42.45, scene: 'signoff', in: 'wipe' },
];
export const DURATION = 48.4;

// story moments (word onsets)
export const M = {
  kicker: 0.45, slam: 0.65, beak: 2.6, showWord: 3.48,
  today: 6.7, name: 7.44, thambema: 8.18, giant: 9.12, island: 10.28,
  frags: [11.95, 12.25, 12.55, 12.85], year: 13.68, skullW: 15.06, humerus: 15.48,
  wingspan: 16.9, twelve: 18.26, skull: 19.6, three: 20.54,
  most: 22.16, notThis: 25.26, muscle: 27.44, spongy: 28.44, hollow: 29.52,
  vert: 30.6, eme: 31.42, half: 33.48, heavy: 35.3,
  graze: 36.3, stalk: [38.2, 40.0], top: 39.16, onFoot: 40.06,
  thatsShow: 42.58, logo: 44.3, nextTime: 44.66, irisOut: [47.3, 48.1],
};
M.hits = [M.slam, M.beak, M.island, ...M.frags, M.year, M.twelve, M.three, M.notThis, M.spongy, M.eme, M.heavy, M.top, M.logo + 0.35];

// caption chunks [start, text]; each holds until the next one (or its own end)
export const CAPS = [
  [0.5, 'Live from 66 million years ago...'], [3.2, "it's THE PREHISTORIC PICTURE SHOW!"], [4.95, null],
  [5.36, 'Welcome, fossil fans!'], [6.7, 'Today: Hatzegopteryx thambema,'], [9.0, 'a giant azhdarchid from Hațeg Island!'], [11.25, null],
  [11.78, 'Buffetaut and colleagues named it in 2002,'], [14.32, 'from a few skull and humerus fragments.'], [16.4, null],
  [16.76, 'Its wingspan reached 10 to 12 metres,'], [19.34, 'and its skull may have been 3 metres long!'], [21.9, null],
  [22.16, 'Most big azhdarchids had light, slender skulls.'], [25.26, 'Not this one!'], [25.84, 'Broad and heavy, with big muscle scars,'],
  [28.06, 'and spongy bones, not hollow!'], [30.2, null],
  [30.6, 'Neck vertebra EME 315 shows'], [32.86, "its neck was half as long as its cousins',"], [34.76, 'and built for heavy loads!'], [36.0, null],
  [36.34, 'With no big predatory dinosaurs on the island,'], [38.28, 'it may have been the top predator,'], [40.06, 'stalking dwarf titanosaurs on foot!'], [42.3, null],
  [42.58, "That's our show! Keep digging,"], [44.18, 'and see you next time on'], [45.38, 'THE PREHISTORIC PICTURE SHOW!'], [47.2, null],
];
