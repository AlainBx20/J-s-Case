import React, { useMemo } from 'react';
import VoiceNarrative from '../components/VoiceNarrative';

export default function RoomFive() {
  const segments = useMemo(() => ([
    { file: 0, t: 0, text: 'You… finally arrived.' },
    { file: 0, t: 4, text: 'I could feel your presence, patient, careful… exactly as I hoped. You’ve followed the path, traced the words, listened to the rhythm. And now… you are here.' },
    { file: 0, t: 16, text: 'But do not think the ordeal is over. This was only the opening act, a whisper before the storm. The real game begins now, and it will test everything — your mind, your patience, your courage.' },
    { file: 0, t: 30, text: 'I cannot leave the shadows myself, but you… you can move where I cannot. Step forward, trust yourself, and follow the hidden thread. Part 2 waits… and it will not forgive mistakes.' },
    { file: 0, t: 44, text: 'The key, the lock, the path… it all begins again. Only this time, the stakes are higher, and the darkness is closer.' },
    { file: 0, t: 58, text: 'To Be Continued — Part 2….' },
  ]), []);

  return (
    <div className="Room RoomFive">
      <h2>The Hidden Room</h2>
      <VoiceNarrative
        audioSources={[{ src: '/Room5.mp3' }]}
        segments={segments}
        revealLagSeconds={1.0}
        forceRevealAll={false}
      />
    </div>
  );
}


