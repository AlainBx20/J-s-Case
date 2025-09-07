import React, { useEffect, useMemo, useRef, useState } from 'react';
import VoiceNarrative from '../components/VoiceNarrative';

export default function RoomFour() {
  const [now, setNow] = useState(() => new Date());
  const hbRef = useRef(null);
  const [locked, setLocked] = useState(() => {
    try { return localStorage.getItem('room4_locked') === '1'; } catch { return false; }
  });
  const [opened, setOpened] = useState(() => {
    try { return localStorage.getItem('room4_opened') === '1'; } catch { return false; }
  });

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 200);
    return () => clearInterval(id);
  }, []);

  // Heartbeat ambience
  useEffect(() => {
    const a = hbRef.current;
    if (!a) return;
    a.volume = 0.12;
    const tryPlay = () => { a.play().catch(() => {}); };
    tryPlay();
    const onInteract = () => { tryPlay(); cleanup(); };
    const cleanup = () => {
      window.removeEventListener('pointerdown', onInteract);
      window.removeEventListener('keydown', onInteract);
    };
    window.addEventListener('pointerdown', onInteract, { once: true });
    window.addEventListener('keydown', onInteract, { once: true });
    return cleanup;
  }, []);

  const segments = useMemo(() => ([
    { file: 0, t: 0, text: 'You’ve come far… but now you must wait. Do not rush. The shadows linger, and the path will only reveal itself when you are ready.' },
    { file: 0, t: 12, text: 'There is a fleeting moment, barely half a heartbeat past the first quarter of the minute. The button waits… it will respond only when the rhythm is right. Do not press too early, do not linger too long.' },
    { file: 0, t: 28, text: 'Listen to the pulse of time. Watch the seconds flow. A whisper will pass twice and a half after the start… that is when the path opens. Feel it. Trust the rhythm.' },
    { file: 0, t: 44, text: 'Move too soon, it slips. Wait too late, it fades. But if you are patient… if you sense the hidden beat, the button will obey. Then… the next stage begins.' },
    { file: 0, t: 58, text: 'J' },
  ]), []);

  // Glitch Jason name variant (mostly 'Jason', sometimes 'J', rarely 'Shadow')
  const [nameVariant, setNameVariant] = useState('Jason');
  useEffect(() => {
    const id = setInterval(() => {
      const r = Math.random();
      if (r < 0.05) setNameVariant('Shadow');
      else if (r < 0.35) setNameVariant('J');
      else setNameVariant('Jason');
    }, 2500);
    return () => clearInterval(id);
  }, []);

  const sec = now.getSeconds();
  const canClick = sec >= 15 && sec < 20 && !locked && !opened;

  function handlePress() {
    if (locked || opened) return;
    if (canClick) {
      setOpened(true);
      try { localStorage.setItem('room4_opened', '1'); } catch {}
      try { document.body.classList.add('room5'); } catch {}
    } else {
      setLocked(true);
      try { localStorage.setItem('room4_locked', '1'); } catch {}
    }
  }

  return (
    <div className="Room RoomFour">
      <h2>Room 4: The Rhythm</h2>
      <audio ref={hbRef} src="/heartbeat.mp3" loop preload="auto" />
      <VoiceNarrative
        audioSources={[{ src: '/Room4.mp3' }]}
        segments={segments.map(s => s.text === 'J' ? { ...s, text: nameVariant } : s)}
        revealLagSeconds={1.0}
      />
      <p style={{ marginTop: 8 }}>— {nameVariant}</p>
      <div className="Card" style={{ marginTop: 16 }}>
        <p>Current seconds: {String(sec).padStart(2, '0')}</p>
        <button className="PrimaryButton" disabled={!canClick} onClick={handlePress}>
          {opened ? 'Opened' : locked ? 'Locked' : 'Attempt'}
        </button>
        {locked && <p className="Error">Too soon or too late. It is sealed.</p>}
        {opened && <p className="Success">You pressed in rhythm. The path opens.</p>}
      </div>
    </div>
  );
}


