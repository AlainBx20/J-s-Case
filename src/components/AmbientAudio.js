import React, { useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';

export default function AmbientAudio() {
  const audioRef = useRef(null);
  const { timerStarted, isExpired } = useGame();

  useEffect(() => {
    const node = audioRef.current;
    if (!node) return;
    node.volume = 0.01; // very low ambience under voiceover

    // expose a global play hook to trigger from a user gesture (e.g., button click)
    window.__ambientPlay = async () => {
      try {
        node.volume = 0.01;
        node.currentTime = 0;
        await node.play();
        try { localStorage.setItem('ambient_wanted', '1'); } catch {}
      } catch (e) {
        // autoplay might still be blocked; ignore
      }
    };

    return () => {
      if (window.__ambientPlay) delete window.__ambientPlay;
    };
  }, []);

  useEffect(() => {
    const node = audioRef.current;
    if (!node) return;
    if (!timerStarted || isExpired) {
      try { node.pause(); } catch {}
    } else {
      node.volume = 0.01;
    }
  }, [timerStarted, isExpired]);

  // Persist intent to have ambience if the game is running
  useEffect(() => {
    try {
      if (timerStarted && !isExpired) {
        localStorage.setItem('ambient_wanted', '1');
      }
    } catch {}
  }, [timerStarted, isExpired]);

  // On refresh, attempt to resume ambience with first user interaction
  useEffect(() => {
    const node = audioRef.current;
    if (!node) return;
    let tried = false;

    async function tryPlay() {
      if (tried) return; tried = true;
      if (!(timerStarted && !isExpired)) return;
      try {
        await node.play();
      } catch {}
    }

    const wanted = (() => { try { return localStorage.getItem('ambient_wanted') === '1'; } catch { return false; } })();
    if (wanted && timerStarted && !isExpired) {
      // Immediate attempt (may fail due to autoplay policies)
      node.volume = 0.01;
      node.play().catch(() => {
        // Fallback to first interaction
        const onInteract = () => { tryPlay(); cleanup(); };
        const onVis = () => { if (document.visibilityState === 'visible') { tryPlay(); cleanup(); } };
        window.addEventListener('pointerdown', onInteract, { once: true });
        window.addEventListener('keydown', onInteract, { once: true });
        document.addEventListener('visibilitychange', onVis);
        function cleanup() {
          window.removeEventListener('pointerdown', onInteract);
          window.removeEventListener('keydown', onInteract);
          document.removeEventListener('visibilitychange', onVis);
        }
      });
    }
  }, [timerStarted, isExpired]);

  return (
    <audio ref={audioRef} src="/Mysterious.mp3" loop preload="auto" />
  );
}


