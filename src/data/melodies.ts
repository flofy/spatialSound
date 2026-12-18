import { AudioTrack, MelodyKey } from '../types';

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
  son3d: {
    name: "Son 3D",
    type: 'audio',
    audioUrl: '/audio/son-3d.mp3'
  }
};