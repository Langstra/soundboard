export type TrackUrlResult = { kind: 'track'; trackId: string } | { kind: 'short-link' } | { kind: 'unsupported' };

export type TrackSummary = {
  trackId: string;
  title: string;
  artist: string;
  durationSeconds: number;
  coverUrl?: string;
};

const TRACK_URL =
  /^https:\/\/open\.spotify\.com\/(?:intl-[a-z]{2,3}(?:-[a-z]{2,4})?\/)?track\/([A-Za-z0-9]{22})(?:[/?#].*)?$/;
const SHORT_LINK = /^https:\/\/spotify\.link\//;
const START_TIME = /^(?:(\d{1,3}):([0-5]\d)|(\d{1,4}))$/;

export function parseTrackUrl(text: string): TrackUrlResult {
  const url = text.trim();
  const trackId = TRACK_URL.exec(url)?.[1];

  if (trackId) {
    return { kind: 'track', trackId };
  }

  return SHORT_LINK.test(url) ? { kind: 'short-link' } : { kind: 'unsupported' };
}

// Accepts "1:13", or only digits read the same way ("113"), because phone number pads have no colon.
export function parseStartTime(text: string): number | undefined {
  const match = START_TIME.exec(text.trim());

  if (!match) {
    return undefined;
  }

  const digits = match[3]?.padStart(3, '0');
  const minutes = Number(digits?.slice(0, -2) ?? match[1]);
  const seconds = Number(digits?.slice(-2) ?? match[2]);

  return seconds < 60 ? minutes * 60 + seconds : undefined;
}

// Puts the colon into a start time while it is typed. Anything it cannot read is left as typed.
export function formatStartInput(text: string): string {
  const digits = text.replace(/:/g, '');

  if (!/^\d{0,4}$/.test(digits)) {
    return text;
  }

  const trimmed = digits.length > 3 ? digits.replace(/^0/, '') : digits;

  return trimmed.length < 3 ? trimmed : `${trimmed.slice(0, -2)}:${trimmed.slice(-2)}`;
}

export function formatTime(totalSeconds: number): string {
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`;
}
