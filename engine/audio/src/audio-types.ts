export interface SoundHandle {
  readonly id: string;
  stop(): void;
}

export interface AudioBus {
  play(soundId: string, volume?: number): SoundHandle;
}
