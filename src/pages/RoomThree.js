import React, { useMemo } from 'react';
import VoiceNarrative from '../components/VoiceNarrative';
import KeyLock from '../components/KeyLock';

export default function RoomThree() {
  const segments = useMemo(() => ([
    { file: 0, t: 0, text: 'You have to hurry… the words I left are shifting, twisting, and fading. Each moment that passes, the text bends in ways you may not recognize if you wait.' },
    { file: 0, t: 12, text: 'This time, the pathway is hidden in plain sight. The key is not letters, not sounds, but something deeper… something you feel when you trace the sentences, when you sense their weight. Count carefully. Follow the rhythm. The pattern is waiting to be revealed to those who notice.' },
    { file: 0, t: 28, text: 'I cannot guide your hands directly. You must see it yourself, line by line, step by step. Only when the hidden sequence aligns will the lock yield. Fail, and the path may vanish forever.' },
    { file: 0, t: 42, text: 'Move quickly… the shadows are patient, but the moments are not. Solve it, and you may glimpse what I cannot reach. Hesitate, and it will be lost.' },
    { file: 0, t: 55, text: '- J' }
  ]), []);

  return (
    <div className="Room RoomThree">
      <h2>Room 3: The Keylock</h2>
      <VoiceNarrative
        audioSources={[{ src: '/Room3.mp3' }]}
        segments={segments}
        revealLagSeconds={1.2}
      />
      <div className="Card" style={{ marginTop: 16 }}>
        <KeyLock combo="3414"flagName="room3_unlocked" onSolved={() => { try { localStorage.setItem('room3_completed', '1'); } catch {} }} />
      </div>
    </div>
  );
}


