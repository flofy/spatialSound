import { AudioTrack, MelodyKey } from '../types';

const repeatPattern = <T,>(pattern: T[], count: number): T[] =>
  Array.from({ length: count }, (_, index) => pattern[index % pattern.length]);

const powerEurodanceRiff = [
  'A4', 'A4', 'C5', 'E5', 'G5', 'E5', 'C5', 'E5',
  'A4', 'C5', 'E5', 'G5', 'A5', 'G5', 'E5', 'C5'
];

const powerEurodanceMelody = [
  ...Array(8).fill(''),
  'A4', '', 'A4', '', 'C5', 'E5', 'G5', 'A5',
  'C5', 'E5', 'G5', 'A5', 'G5', 'E5', 'C5', 'E5',
  ...powerEurodanceRiff,
  ...powerEurodanceRiff,
  'A4', '', 'E5', '', 'G5', '', 'E5', 'A4'
];

const powerEurodanceBass = [
  ...Array(16).fill(''),
  ...repeatPattern(['A2', 'A2', 'A2', 'A2', 'C3', 'C3', 'E3', 'E3'], 2),
  ...repeatPattern(['A2', 'A2', 'A2', 'A2', 'G2', 'G2', 'E2', 'E2'], 8),
  ...repeatPattern(['A2', '', 'A2', '', 'G2', '', 'E2', ''], 4)
];

const powerEurodanceChords: string[][] = [
  ...Array(4).fill([]),
  ['A3', 'C4', 'E4'], ['A3', 'C4', 'E4'],
  ['F3', 'A3', 'C4'], ['G3', 'B3', 'D4'],
  ...repeatPattern([
    ['A3', 'C4', 'E4'], ['A3', 'C4', 'E4'],
    ['F3', 'A3', 'C4'], ['G3', 'B3', 'D4']
  ], 4),
  ...repeatPattern([
    ['A3', 'C4', 'E4'], [], ['G3', 'B3', 'D4'], []
  ], 2)
];

const powerEurodanceDrums = Array.from({ length: 64 }, (_, beat) => {
  if (beat < 8) return beat % 4 === 0 ? 'C1' : '';
  if (beat < 16) return beat % 2 === 0 ? 'C1' : 'G1';
  if (beat < 56) return 'C1';
  return beat % 4 === 0 ? 'C1' : '';
});

const powerEurodanceLead = [
  ...Array(8).fill(''),
  'A4', 'C5', 'E5', 'C5', 'A4', 'C5', 'E5', 'G5',
  'A5', 'G5', 'E5', 'C5', 'E5', 'G5', 'A5', 'G5',
  ...repeatPattern([
    'A4', 'C5', 'E5', 'G5', 'A5', 'G5', 'E5', 'C5',
    'D5', 'F5', 'A5', 'F5', 'G5', 'B5', 'A5', 'G5'
  ], 2),
  'A5', 'G5', 'E5', 'C5', 'A4', 'C5', 'E5', 'G5',
  'A5', '', 'G5', '', 'E5', '', 'A4', ''
];

export const melodies: Record<MelodyKey, AudioTrack> = {
  naive: {
    name: "Naive Melody",
    type: 'melody',
    notes: ['C4', 'E4', 'G4', 'C5', 'E5', 'G4', 'F4', 'C4'],
    durations: ['4n', '4n', '4n', '2n', '4n', '4n', '2n', '2n'],
    drums: ['C1', '', 'C1', '', 'C1', '', 'C1', ''],
    drumDurations: ['4n', '4n', '4n', '4n', '4n', '4n', '4n', '4n'],
    tempo: 85
  },
  power8bit: {
    name: "POWER 8-BIT",
    type: 'melody',
    tempo: 124,
    oscillatorType: 'square',
    patternInterval: '4n',
    noteDuration: '8n',
    notes: [
      'A4', 'E5', 'C5', 'E5', 'G5', 'E5', 'C5', 'E5',
      'A4', 'E5', 'C5', 'E5', 'G5', 'A5', 'G5', 'E5',
      'A4', 'C5', 'E5', 'G5', 'A5', 'G5', 'E5', 'C5',
      'D5', 'F5', 'A5', 'G5', 'F5', 'E5', 'D5', 'C5',
      'A5', 'G5', 'E5', 'C5', 'E5', 'G5', 'A5', 'G5',
      'E5', 'C5', 'E5', 'G5', 'B5', 'A5', 'G5', 'E5',
      'F5', 'E5', 'C5', 'A4', 'C5', 'E5', 'G5', 'E5',
      'D5', 'C5', 'A4', 'C5', 'E5', 'C5', 'A4', 'A4'
    ],
    drums: ['C1', '', 'C1', '', 'C1', '', 'C1', '', 'C1', '', 'C1', '', 'C1', '', 'C1', ''],
    drumDurations: ['8n', '8n', '8n', '8n', '8n', '8n', '8n', '8n', '8n', '8n', '8n', '8n', '8n', '8n', '8n', '8n']
  },
  power8bitV2: {
    name: "POWER 8-BIT · EURODANCE",
    type: 'melody',
    tempo: 130,
    oscillatorType: 'square',
    envelopePreset: 'chip',
    patternInterval: '4n',
    noteDuration: '8n',
    notes: powerEurodanceMelody,
    bassNotes: powerEurodanceBass,
    bassInterval: '8n',
    bassNoteDuration: '8n',
    chordNotes: powerEurodanceChords,
    chordInterval: '2n',
    chordDuration: '8n',
    drums: powerEurodanceDrums,
    drumDurations: Array(64).fill('8n')
  },
  powerEurodance: {
    name: "POWER · EURODANCE",
    type: 'melody',
    tempo: 132,
    oscillatorType: 'sawtooth',
    envelopePreset: 'dance',
    patternInterval: '4n',
    noteDuration: '8n',
    notes: powerEurodanceLead,
    bassNotes: powerEurodanceBass,
    bassInterval: '8n',
    bassNoteDuration: '8n',
    chordNotes: powerEurodanceChords,
    chordInterval: '2n',
    chordDuration: '8n',
    drums: powerEurodanceDrums,
    drumDurations: Array(64).fill('8n')
  },
  son3d: {
    name: "Son 3D",
    type: 'audio',
    audioUrl: '/audio/son-3d.mp3'
  }
};
