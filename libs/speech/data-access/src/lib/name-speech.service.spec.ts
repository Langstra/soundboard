import { TestBed } from '@angular/core/testing';
import { NameSpeechService } from './name-speech.service';
import { provideSpeech } from './speech-config';
import { SpeechEngine } from './speech-engine';

const spoken: string[] = [];
let cancelCount = 0;
let supported = true;

class FakeEngine extends SpeechEngine {
  isSupported(): boolean {
    return supported;
  }

  speak(text: string): Promise<void> {
    spoken.push(text);
    return Promise.resolve();
  }

  cancel(): void {
    cancelCount++;
  }
}

function createService(enabled: boolean): NameSpeechService {
  TestBed.configureTestingModule({ providers: [provideSpeech({ enabled, engine: FakeEngine })] });
  return TestBed.inject(NameSpeechService);
}

describe('NameSpeechService', () => {
  beforeEach(() => {
    spoken.length = 0;
    cancelCount = 0;
    supported = true;
  });

  it('speaks and cancels through the engine when enabled', async () => {
    const service = createService(true);

    await service.speak('Tijs');
    service.cancel();

    expect(service.isAvailable).toBe(true);
    expect(spoken).toEqual(['Tijs']);
    expect(cancelCount).toBe(1);
  });

  it('does nothing when the feature flag is off', async () => {
    const service = createService(false);

    await service.speak('Tijs');
    service.cancel();

    expect(service.isAvailable).toBe(false);
    expect(spoken).toEqual([]);
    expect(cancelCount).toBe(0);
  });

  it('is unavailable when the browser does not support speech', () => {
    supported = false;

    expect(createService(true).isAvailable).toBe(false);
  });
});
