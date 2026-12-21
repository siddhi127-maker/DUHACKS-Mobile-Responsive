export type LampState = "" | "r" | "g";

let sharedAudioCtx: AudioContext | null = null;

function getSharedAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!sharedAudioCtx || sharedAudioCtx.state === "closed") {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === "suspended") {
    void sharedAudioCtx.resume().catch(() => {
      // Ignore resume failure prior to user gesture
    });
  }
  return sharedAudioCtx;
}

export function playBeep(freq = 880) {
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(now);
    osc.stop(now + 0.14);
  } catch {
    // Audio playback may be blocked by browser autoplay policy
  }
}

export function playEngineRev() {
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(60, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 1.4);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(now);
    osc.stop(now + 1.6);
  } catch {
    // Audio playback may be blocked by browser autoplay policy
  }
}

export interface EngineSoundHandle {
  stop: (fadeMs?: number) => void;
}

let activeEngineAudio: HTMLAudioElement | null = null;
let activeFadeTimer: number | null = null;
let isEngineAudioActive = false;

export function isStartingEnginePlaying(): boolean {
  return isEngineAudioActive;
}

function clearEngineAudio() {
  if (activeFadeTimer !== null) {
    window.clearInterval(activeFadeTimer);
    activeFadeTimer = null;
  }
  if (activeEngineAudio) {
    try {
      activeEngineAudio.pause();
      activeEngineAudio.removeAttribute("src");
      activeEngineAudio.load();
    } catch {
      // ignore audio teardown errors
    }
    activeEngineAudio = null;
  }
  isEngineAudioActive = false;
}

/**
 * Play the starting engine audio clip (/audio/engine-start.mp3).
 * Distinguishes browser autoplay blocks (NotAllowedError) from teardown aborts.
 */
export function playStartingEngineSound(options?: {
  volume?: number;
  onBlocked?: () => void;
  onPlaying?: () => void;
}): EngineSoundHandle {
  const targetVolume = options?.volume ?? 0.85;
  if (typeof window === "undefined") {
    return { stop: () => {} };
  }

  clearEngineAudio();

  let stopped = false;
  const audio = new Audio("/audio/engine-start.mp3");
  audio.preload = "auto";
  audio.volume = targetVolume;
  activeEngineAudio = audio;

  let settled = false;
  let loadTimer: number | null = null;
  const settlePlaying = () => {
    if (settled || stopped || activeEngineAudio !== audio) return;
    settled = true;
    if (loadTimer !== null) {
      window.clearTimeout(loadTimer);
      loadTimer = null;
    }
    isEngineAudioActive = true;
    options?.onPlaying?.();
  };
  const settleBlocked = () => {
    if (settled || stopped || activeEngineAudio !== audio) return;
    settled = true;
    if (loadTimer !== null) {
      window.clearTimeout(loadTimer);
      loadTimer = null;
    }
    isEngineAudioActive = false;
    options?.onBlocked?.();
  };

  audio.addEventListener(
    "ended",
    () => {
      if (activeEngineAudio === audio) {
        clearEngineAudio();
      }
    },
    { once: true }
  );

  audio.addEventListener("error", settleBlocked, { once: true });

  // Safety fallback if audio buffering stalls before playback begins
  loadTimer = window.setTimeout(() => {
    if (!settled && audio.paused) {
      settleBlocked();
    }
  }, 900);

  try {
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(settlePlaying)
        .catch((err: unknown) => {
          if (stopped || activeEngineAudio !== audio) return;
          const errName =
            err && typeof err === "object" && "name" in err
              ? String((err as { name?: unknown }).name)
              : "";
          if (errName !== "AbortError") {
            settleBlocked();
          }
        });
    } else {
      settlePlaying();
    }
  } catch {
    settleBlocked();
  }

  return {
    stop: (fadeMs = 0) => {
      if (stopped) return;
      stopped = true;
      if (loadTimer !== null) {
        window.clearTimeout(loadTimer);
        loadTimer = null;
      }
      if (activeEngineAudio !== audio) return;

      if (fadeMs <= 0 || audio.paused) {
        clearEngineAudio();
        return;
      }

      const startVol = audio.volume;
      const steps = Math.max(1, Math.round(fadeMs / 50));
      let step = 0;
      activeFadeTimer = window.setInterval(() => {
        step += 1;
        if (activeEngineAudio !== audio) {
          if (activeFadeTimer !== null) {
            window.clearInterval(activeFadeTimer);
            activeFadeTimer = null;
          }
          return;
        }
        const ratio = Math.max(0, 1 - step / steps);
        audio.volume = startVol * ratio;
        if (step >= steps) {
          clearEngineAudio();
        }
      }, 50);
    },
  };
}

export interface BackgroundMusicState {
  playing: boolean;
  muted: boolean;
  blocked: boolean;
}

const BG_TARGET_VOLUME = 0.28;

let bgAudio: HTMLAudioElement | null = null;
let bgFadeTimer: number | null = null;
let bgUserMuted = false;
let bgPlaying = false;
let bgBlocked = false;
let bgUnlocked = false;
let bgStartRequested = false;
const bgListeners = new Set<(state: BackgroundMusicState) => void>();

function isSaveDataEnabled(): boolean {
  if (typeof navigator === "undefined") return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(conn?.saveData);
}

function emitBgState() {
  const snapshot: BackgroundMusicState = {
    playing: bgPlaying,
    muted: bgUserMuted,
    blocked: bgBlocked,
  };
  bgListeners.forEach((listener) => listener(snapshot));
}

export function getBackgroundMusicState(): BackgroundMusicState {
  return {
    playing: bgPlaying,
    muted: bgUserMuted,
    blocked: bgBlocked,
  };
}

export function subscribeBackgroundMusic(
  listener: (state: BackgroundMusicState) => void
): () => void {
  bgListeners.add(listener);
  listener(getBackgroundMusicState());
  return () => {
    bgListeners.delete(listener);
  };
}

export function isBackgroundMusicPlaying(): boolean {
  return bgPlaying;
}

function ensureBgAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!bgAudio) {
    bgAudio = new Audio("/audio/background-theme.flac");
    bgAudio.loop = true;
    bgAudio.preload = "none";
    bgAudio.volume = 0;
  }
  return bgAudio;
}

function clearBgFade() {
  if (bgFadeTimer !== null) {
    window.clearInterval(bgFadeTimer);
    bgFadeTimer = null;
  }
}

/**
 * Prime & unlock the background music HTMLAudioElement inside a user gesture
 * so later playback after the intro lights sequence is not blocked.
 */
export function unlockBackgroundMusic() {
  if (isSaveDataEnabled()) return;
  const audio = ensureBgAudio();
  if (!audio || bgUnlocked) return;

  try {
    const prevVol = audio.volume;
    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          bgUnlocked = true;
          if (!bgPlaying && !bgStartRequested) {
            audio.pause();
            audio.currentTime = 0;
            audio.volume = prevVol;
          }
        })
        .catch(() => {
          // Ignore unlock failure if browser still disallows
        });
    }
  } catch {
    // ignore
  }
}

export function startBackgroundMusic(fadeMs = 1400, userInitiated = false) {
  if (bgUserMuted || (!userInitiated && isSaveDataEnabled())) {
    bgPlaying = false;
    emitBgState();
    return;
  }

  const audio = ensureBgAudio();
  if (!audio) return;

  bgStartRequested = true;
  clearBgFade();

  const fadeIn = () => {
    bgPlaying = true;
    bgBlocked = false;
    emitBgState();

    if (fadeMs <= 0) {
      audio.volume = BG_TARGET_VOLUME;
      return;
    }

    const startVol = audio.volume;
    const steps = Math.max(1, Math.round(fadeMs / 50));
    let step = 0;
    bgFadeTimer = window.setInterval(() => {
      step += 1;
      const ratio = Math.min(1, step / steps);
      audio.volume = startVol + (BG_TARGET_VOLUME - startVol) * ratio;
      if (step >= steps) {
        clearBgFade();
      }
    }, 50);
  };

  if (!audio.paused) {
    fadeIn();
    return;
  }

  audio.volume = 0;
  try {
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          bgUnlocked = true;
          if (bgUserMuted || !bgStartRequested) {
            audio.pause();
            return;
          }
          fadeIn();
        })
        .catch((err: unknown) => {
          const errName =
            err && typeof err === "object" && "name" in err
              ? String((err as { name?: unknown }).name)
              : "";
          if (errName !== "AbortError") {
            bgPlaying = false;
            bgBlocked = true;
            emitBgState();
          }
        });
    } else {
      fadeIn();
    }
  } catch {
    bgPlaying = false;
    bgBlocked = true;
    emitBgState();
  }
}

export function pauseBackgroundMusic(fadeMs = 300) {
  bgStartRequested = false;
  const audio = bgAudio;
  if (!audio || audio.paused) {
    bgPlaying = false;
    emitBgState();
    return;
  }

  clearBgFade();
  bgPlaying = false;
  emitBgState();

  if (fadeMs <= 0) {
    audio.pause();
    audio.volume = 0;
    return;
  }

  const startVol = audio.volume;
  const steps = Math.max(1, Math.round(fadeMs / 40));
  let step = 0;
  bgFadeTimer = window.setInterval(() => {
    step += 1;
    const ratio = Math.max(0, 1 - step / steps);
    audio.volume = startVol * ratio;
    if (step >= steps) {
      clearBgFade();
      audio.pause();
    }
  }, 40);
}

export function toggleBackgroundMusic() {
  if (bgPlaying) {
    bgUserMuted = true;
    bgBlocked = false;
    pauseBackgroundMusic(220);
    return;
  }

  bgUserMuted = false;
  bgBlocked = false;
  startBackgroundMusic(500, true);
}

export function startLightsSequence(
  lampCount: number,
  onUpdate: (lamps: LampState[]) => void,
  shouldPlaySound: () => boolean,
  onDone?: () => void,
  skipGreenRev = false
): () => void {
  const timers: number[] = [];
  const state: LampState[] = Array(lampCount).fill("");
  onUpdate([...state]);

  for (let i = 0; i < lampCount; i++) {
    const idx = i;
    timers.push(
      window.setTimeout(() => {
        state[idx] = "r";
        onUpdate([...state]);
        if (shouldPlaySound()) {
          playBeep(780 + idx * 70);
        }
      }, 500 + i * 450)
    );
  }

  const greenAt = 500 + lampCount * 450 + 800;
  timers.push(
    window.setTimeout(() => {
      onUpdate(Array(lampCount).fill("g"));
      if (shouldPlaySound() && !skipGreenRev) {
        playEngineRev();
      }
    }, greenAt)
  );

  timers.push(
    window.setTimeout(() => {
      onDone?.();
    }, greenAt + 900)
  );

  return () => {
    timers.forEach((id) => window.clearTimeout(id));
  };
}
