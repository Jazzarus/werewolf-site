"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./tools.module.css";

type Sound = {
  label: string;
  src: string;
};

/**
 * One small play button per sound. Audio loads only when a button is
 * pressed, and only one sound plays at a time.
 */
export function SoundPreview({ sounds }: { sounds: Sound[] }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);

  useEffect(() => () => audioRef.current?.pause(), []);

  function toggle(sound: Sound) {
    const current = audioRef.current;
    if (current) {
      current.pause();
      current.currentTime = 0;
    }
    if (playing === sound.src) {
      setPlaying(null);
      return;
    }

    const audio = new Audio(sound.src);
    audioRef.current = audio;
    audio.addEventListener("ended", () => setPlaying(null));
    setPlaying(sound.src);
    audio.play().catch(() => setPlaying(null));
  }

  return (
    <ul className={styles.soundList} aria-label="Listen to the sounds">
      {sounds.map((sound) => {
        const isPlaying = playing === sound.src;
        return (
          <li key={sound.src}>
            <button
              type="button"
              className={styles.soundButton}
              data-playing={isPlaying || undefined}
              aria-pressed={isPlaying}
              onClick={() => toggle(sound)}
            >
              <span className={styles.soundIcon} aria-hidden="true">
                {isPlaying ? (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="6" width="12" height="12" rx="1" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                  </svg>
                )}
              </span>
              <span className={styles.soundLabel}>
                <span className={styles.visuallyHidden}>
                  {isPlaying ? "Stop " : "Play "}
                </span>
                {sound.label}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
