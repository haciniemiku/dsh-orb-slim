/**
 * The voice stack the ball used to run: wake word, dictation, and spoken replies.
 *
 * This mirror build does not speak. The ball renders a Session the main window already owns
 * and appends prompts to it; listening and talking were a second, independent runtime
 * (a forked child, ~197 MB of models, two native engines), and none of it survives here.
 *
 * These stubs keep the call sites honest instead of deleting every one of them: the host
 * still tells voice when a turn starts and ends, and that is now simply free.
 *
 * @module dsh-orb/host/voice-off
 */

/** Which column used to be listening. Nothing listens now, so only `off` is ever returned. */
export type ListenMode = 'off' | 'command' | 'wake'

/** One downloadable model's state as the settings page used to show it. */
export interface VoiceModelState {
  readonly present: boolean
  readonly downloading: boolean
  readonly progress: number
}

/** The three models the voice stack needed, all absent. */
export interface VoiceModels {
  readonly wake: VoiceModelState
  readonly tts: VoiceModelState
  readonly asr: VoiceModelState
}

/** A model the old settings page could download. Kept for the route types that name it. */
export type VoiceModelKind = keyof VoiceModels

const ABSENT: VoiceModelState = { present: false, downloading: false, progress: 0 }

/**
 * Every model absent, which is what a deployment with no voice runtime can offer.
 * @returns the three model states, all marked absent.
 */
export function absentVoiceModels(): VoiceModels {
  return { wake: ABSENT, tts: ABSENT, asr: ABSENT }
}

/**
 * The ball's former voice controller, now inert.
 *
 * The method surface is the one `OrbRuntime` calls; keeping it means turn boundaries,
 * questions, and translations still notify a controller that simply does nothing.
 */
export class VoiceController {
  /** @param _options - the wiring the real controller took; ignored. */
  constructor(_options?: unknown) {}

  /** @param _initial - the state the helper page started in; ignored. */
  start(_initial?: { agentBusy?: boolean; questionOpen?: boolean }): void {}

  close(): void {}

  /** @returns null: this build never opens a microphone. */
  microphone(): boolean | null {
    return null
  }

  /** @returns false: nothing is ever holding the microphone open. */
  holdState(): boolean {
    return false
  }

  applySettings(): void {}

  /** @param _pinned - whether the panel is pinned; ignored. */
  setPinned(_pinned: boolean): void {}

  activity(): void {}

  /** @param _busy - whether a translation is streaming; ignored. */
  setTranslationBusy(_busy: boolean): void {}

  clearTranslation(): void {}

  beginTurn(): void {}

  prepareNewTurn(): void {}

  endTurn(): void {}

  /** @param _key - the assistant block key; ignored. @param _text - its text; ignored. */
  noteAssistant(_key: string, _text: string): void {}

  tool(): void {}

  questionOpened(): void {}

  questionClosed(): void {}

  haltSpeech(): void {}

  clearSession(): void {}

  /** @returns off: no column is ever listening. */
  listenMode(): ListenMode {
    return 'off'
  }

  /** @returns false: nothing is being spoken. */
  speaking(): boolean {
    return false
  }

  resumeAfterInterjectFailure(): void {}
}

/**
 * The former model-download controller, now inert.
 *
 * Every model reports absent and every download reports `present`, so the settings routes
 * that outlived the controller cannot start a transfer that has nowhere to land.
 */
export class VoiceDownloads {
  constructor(..._args: unknown[]) {}

  /** @returns the three model states, all absent. */
  view(): VoiceModels {
    return absentVoiceModels()
  }

  /** @param _kind - the requested model; ignored. @returns present, so nothing downloads. */
  begin(_kind: VoiceModelKind): Promise<'started' | 'busy' | 'present'> {
    return Promise.resolve('present')
  }
}
