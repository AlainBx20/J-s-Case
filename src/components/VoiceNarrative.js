import React, { useEffect, useMemo, useRef, useState } from 'react';

// Renders text segments in sync with one or more audio files.
// Props:
// - audioSources: array of { src: string }
// - segments: array of { t: number (seconds cumulative), text: string }
// - onComplete?: () => void
// segments now support per-file timing: { file: number, t: seconds, text }
export default function VoiceNarrative({ audioSources = [], segments = [], onComplete, revealLagSeconds = 1.2, forceRevealAll = false, replayKey }) {
  const audioRef = useRef(null);
  const [playingIndex, setPlayingIndex] = useState(0);
  const [revealedCount, setRevealedCount] = useState(0);
  const [needsGesture, setNeedsGesture] = useState(false);
  const [glitches, setGlitches] = useState([]); // { line, word, until }
  const cues = useMemo(() => segments.slice().sort((a,b) => (a.file - b.file) || (a.t - b.t)), [segments]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    function onTime() {
      const t = audio.currentTime;
      let count = 0;
      for (let i = 0; i < cues.length; i++) {
        const seg = cues[i];
        if (seg.file < playingIndex) {
          count = i + 1; // all previous files fully revealed
          continue;
        }
        if (seg.file === playingIndex && t >= (seg.t + revealLagSeconds)) {
          count = i + 1;
        }
      }
      setRevealedCount(count);
    }
    function onEnded() {
      if (playingIndex < audioSources.length - 1) {
        const next = playingIndex + 1;
        setPlayingIndex(next);
        // slight defer to swap src then play
        setTimeout(() => {
          try { audioRef.current && audioRef.current.play(); } catch {}
        }, 50);
      } else {
        onTime();
        if (typeof onComplete === 'function') onComplete();
      }
    }
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('ended', onEnded);
    };
  }, [playingIndex, cues, audioSources.length, onComplete]);

  // When forceRevealAll toggles on, reveal all text without playing
  useEffect(() => {
    if (forceRevealAll) {
      setRevealedCount(cues.length);
      const a = audioRef.current;
      if (a) {
        try { a.pause(); } catch {}
      }
    }
  }, [forceRevealAll, cues.length]);

  // Replay support: when replayKey changes, restart audio from first file but keep text revealed
  useEffect(() => {
    if (replayKey == null) return;
    const a = audioRef.current;
    if (!a) return;
    setPlayingIndex(0);
    setTimeout(() => {
      try { a.currentTime = 0; a.play(); } catch {}
    }, 50);
  }, [replayKey]);

  // Periodic word obfuscation effect for revealed lines
  useEffect(() => {
    const id = setInterval(() => {
      if (revealedCount <= 0) return;
      const lineIndex = Math.floor(Math.random() * revealedCount);
      const words = (cues[lineIndex]?.text || '').split(/\s+/).filter(Boolean);
      if (words.length === 0) return;
      const wordIndex = Math.floor(Math.random() * words.length);
      const duration = 800 + Math.floor(Math.random() * 900); // 0.8s - 1.7s
      const until = Date.now() + duration;
      setGlitches(prev => [...prev.filter(g => g.until > Date.now()), { line: lineIndex, word: wordIndex, until }]);
    }, 2200);
    return () => clearInterval(id);
  }, [revealedCount, cues]);

  function isGlitched(line, word) {
    const now = Date.now();
    return glitches.some(g => g.line === line && g.word === word && g.until > now);
  }

  function scramble(word) {
    const glyphs = ['█','▮','▯','▒','▒','░','@','#','*','~'];
    const len = Math.max(1, Math.min(6, word.length));
    let out = '';
    for (let i = 0; i < len; i++) out += glyphs[Math.floor(Math.random() * glyphs.length)];
    return out;
  }

  function totalOffsetBefore() { return 0; }

  useEffect(() => {
    // Auto-play when mounted if user already interacted elsewhere; otherwise Systems will trigger.
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0.6; // narrative should be louder than ambience; caller can adjust externally if needed
  }, []);

  // Try to start playback when source or index changes
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (forceRevealAll) return; // don't play in force reveal mode
    const tryPlay = async () => {
      try {
        await a.play();
        setNeedsGesture(false);
      } catch (e) {
        setNeedsGesture(true);
      }
    };
    tryPlay();
  }, [playingIndex, forceRevealAll]);

  const src = audioSources[playingIndex]?.src;

  return (
    <div className="VoiceNarrative">
      {src ? (
        <audio src={src} ref={audioRef} preload="auto" />
      ) : null}
      <div className="NarrativeBlock">
        {cues.map((seg, i) => {
          const words = String(seg.text).split(/(\s+)/); // keep spaces
          return (
            <p key={i} className={i < revealedCount ? 'reveal show' : 'reveal'}>
              {words.map((token, wIdx) => {
                // words array includes spaces as tokens; normalize word index for glitch matching
                const isSpace = /\s+/.test(token);
                if (isSpace) return token;
                // compute semantic word position among non-space tokens
                const semanticIndex = words.slice(0, wIdx).filter(t => !/\s+/.test(t)).length;
                if (i < revealedCount && isGlitched(i, semanticIndex)) {
                  return <span key={wIdx} className="glitch">{scramble(token)}</span>;
                }
                return <span key={wIdx}>{token}</span>;
              })}
            </p>
          );
        })}
      </div>
      {needsGesture && !forceRevealAll && (
        <div style={{ marginTop: 8 }}>
          <button className="PrimaryButton" onClick={() => { const a = audioRef.current; if (a) { a.play().then(() => setNeedsGesture(false)).catch(() => {}); } }}>Play audio</button>
        </div>
      )}
    </div>
  );
}


