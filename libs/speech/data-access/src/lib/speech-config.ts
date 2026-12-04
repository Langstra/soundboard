import { EnvironmentProviders, InjectionToken, makeEnvironmentProviders, Type } from '@angular/core';
import { SpeechEngine } from './speech-engine';

export type SpeechConfig = {
  enabled: boolean;
  engine: Type<SpeechEngine>;
};

export const SPEECH_ENABLED = new InjectionToken<boolean>('SPEECH_ENABLED');

export function provideSpeech(config: SpeechConfig): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: SPEECH_ENABLED, useValue: config.enabled },
    { provide: SpeechEngine, useClass: config.engine },
  ]);
}
