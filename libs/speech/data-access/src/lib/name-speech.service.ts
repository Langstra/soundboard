import { inject, Service } from '@angular/core';
import { SPEECH_ENABLED } from './speech-config';
import { SpeechEngine } from './speech-engine';

@Service()
export class NameSpeechService {
  private readonly engine = inject(SpeechEngine);

  readonly isEnabled = inject(SPEECH_ENABLED);

  // Off by feature flag or unsupported by the browser: callers hide their UI and speak() does nothing.
  readonly isAvailable = this.isEnabled && this.engine.isSupported();

  speak(text: string): Promise<void> {
    return this.isAvailable ? this.engine.speak(text) : Promise.resolve();
  }

  cancel(): void {
    if (this.isAvailable) {
      this.engine.cancel();
    }
  }
}
