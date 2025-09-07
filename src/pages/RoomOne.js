import React, { useMemo, useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import PuzzleNote from '../components/PuzzleNote';
import VoiceNarrative from '../components/VoiceNarrative';

export default function RoomOne() {
  const { flags, timerStarted, isExpired } = useGame();
  const [completed, setCompleted] = useState(() => {
    try { return localStorage.getItem('room1_completed') === '1'; } catch { return false; }
  });
  const [replayToken, setReplayToken] = useState(0);
  const storySegments = useMemo(() => ([
    // File 0 (Room11.mp3) ends at: "Even my shadow stayed behind."
    { file: 0, t: 0, text: 'I was nineteen when the streets swallowed me. The morning felt wrong, like the air had teeth.' },
    { file: 0, t: 6, text: 'My car was useless, rotting at the repair shop, so I called for help. A co-worker said we\'d meet at Benson High. Only eight blocks. I could walk that in silence.' },
    { file: 0, t: 16, text: 'At 10:45, I dragged the bins with my little brother. The neighbor\'s eyes followed me.' },
    { file: 0, t: 22, text: 'I waved, but the sound of plastic wheels scraping the curb was the last normal sound I remember.' },
    { file: 0, t: 29, text: 'I started walking. The pavement hummed under my shoes. Every step grew heavier, like something beneath was pulling me closer.' },
    { file: 0, t: 40, text: 'The houses leaned in, whispering, their windows black with secrets.' },
    { file: 0, t: 46, text: 'By 11:15, I should have reached the school. I should have seen the gates, the brick walls. I should have seen him waiting.' },
    { file: 0, t: 56, text: 'But the road twisted. It was only eight blocks, yet it stretched and folded like a throat swallowing itself.' },
    { file: 0, t: 66, text: 'I kept walking but Benson never arrived. The silence grew unbearable. The crows had stopped. Even my shadow stayed behind.' },
    // File 1 (Room12.mp3) continues the rest
    { file: 1, t: 0, text: 'They searched the cameras. No trace of me. No reflection, no figure. As if I never left the house. As if the street itself decided I belonged elsewhere.' },
    { file: 1, t: 16, text: 'And now I wander, circling the same half-mile, forever caught between the trash cans and the waiting car. Forever nineteen. Forever missing.' },
    { file: 1, t: 31, text: 'If you are reading this, you\'ve stepped into my path. Follow too far, and the road may decide it prefers your footsteps over mine.' },
  ]), []);

  return (
    <div className="Room RoomOne">
      <h2>Room 1: The J's Walk</h2>

      {!timerStarted ? (
        <p className="Hint">The room remains inert. You feel time hasn't started yet.</p>
      ) : isExpired ? (
        <p className="Error">The lights go out. Time's up.</p>
      ) : (
        <>
          <VoiceNarrative
            audioSources={[{ src: '/Room11.mp3' }, { src: '/Room12.mp3' }]}
            segments={storySegments}
            revealLagSeconds={2.1}
            forceRevealAll={completed}
            onComplete={() => { try { localStorage.setItem('room1_completed', '1'); } catch {}; setCompleted(true); }}
            replayKey={replayToken}
          />
          {completed && (
            <div style={{ marginTop: 8 }}>
              <button className="PrimaryButton" onClick={() => setReplayToken(t => t + 1)}>Re-hear</button>
            </div>
          )}
          <div className="Card" style={{ marginTop: 16 }}>
            <p className="Hint">Hidden within this entry is one final keyword. No hints. No guidance. Only the silence between the words will tell you what it is.</p>
            <PuzzleNote keyword="shadow" />
          </div>
        </>
      )}
    </div>
  );
}


