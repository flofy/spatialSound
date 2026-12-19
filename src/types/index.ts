export interface Position {
  x: number;
  y: number;
}

export interface Melody {
  name: string;
  notes: string[];
  durations: string[];
  tempo: number;
}

export interface AudioTrack {
  name: string;
  type: 'melody' | 'audio';
  notes?: string[];
  durations?: string[];
  drums?: string[];
  drumDurations?: string[];
  drumInterval?: string;
  tempo?: number;
  oscillatorType?: 'sine' | 'square';
  patternInterval?: string;
  noteDuration?: string;
  envelopePreset?: 'chip';
  bassNotes?: string[];
  bassInterval?: string;
  bassNoteDuration?: string;
  chordNotes?: string[][];
  chordInterval?: string;
  chordDuration?: string;
  audioUrl?: string;
}

export type MelodyKey = 'naive' | 'power8bit' | 'power8bitV2' | 'son3d';

export interface AudioState {
  isPlaying: boolean;
  speed: number;
  melody: MelodyKey;
  autoRotate: boolean;
  position: Position;
  isDragging: boolean;
  volume: number;
  useCustomAudio: boolean;
  customFileName: string;
}