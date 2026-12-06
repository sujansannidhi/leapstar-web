import sample from "./sample.json";
import ideaToBusiness from "./idea-to-business-2026-12-05.json";
import carlosVaz from "./carlos-vaz-2026-11-21.json";
import andyKumar from "./business-entrepreneurship-andy-kumar.json";

/**
 * One JSON file per session recording. The planned recording agent writes these:
 * upload the video, and it fills in keyMoments and transcript. Until a file has
 * real data, the page shows "Recording coming soon" and nothing else.
 *
 * `sample.json` exists only so the player can be reviewed. It is never attached
 * to a real session unless SHOW_SAMPLE_RECORDING is true.
 */
export interface KeyMoment {
  /** Seconds from the start of the video. */
  at: number;
  label: string;
}
export interface TranscriptLine {
  at: number;
  speaker: string;
  text: string;
}
export interface Recording {
  eventId: string;
  sample: boolean;
  title: string | null;
  durationSeconds: number | null;
  /** Path or URL of the video file. null until the recording is uploaded. */
  video: string | null;
  /** Path of the speaker's presentation (PDF), if they shared one. */
  slides: string | null;
  keyMoments: KeyMoment[];
  transcript: TranscriptLine[];
}

/** While true, sessions with no real recording show the sample player (clearly labelled) so the layout can be reviewed. Set to false before launch. */
export const SHOW_SAMPLE_RECORDING = true;

const all = [ideaToBusiness, carlosVaz, andyKumar] as Recording[];
export const recordings = new Map(all.map((r) => [r.eventId, r]));
export const sampleRecording = sample as unknown as Recording;

export function hasRealRecording(r: Recording | undefined): r is Recording {
  return Boolean(r && r.video && r.durationSeconds);
}

/** The recording to show for a session: the real one, the labelled sample, or nothing. */
export function recordingFor(eventId: string): Recording | null {
  const r = recordings.get(eventId);
  if (hasRealRecording(r)) return r;
  return SHOW_SAMPLE_RECORDING ? { ...sampleRecording, eventId } : null;
}
