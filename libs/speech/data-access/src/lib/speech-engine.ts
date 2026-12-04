// Swap the text-to-speech implementation by providing another subclass in `provideSpeech`.
export abstract class SpeechEngine {
  abstract isSupported(): boolean;
  abstract speak(text: string): Promise<void>;
  abstract cancel(): void;
}
