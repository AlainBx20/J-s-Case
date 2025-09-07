import React, { useMemo, useState } from 'react';
import VoiceNarrative from '../components/VoiceNarrative';
import PuzzleNote from '../components/PuzzleNote';

export default function RoomTwo() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorText, setErrorText] = useState('');
  const [guide, setGuide] = useState(false);

  const guideSegments = useMemo(() => ([
    { file: 0, t: 0, text: 'You hear me because the normal paths are closed. I have tried to speak before, through letters and whispers, but time has stretched too thin.' },
    { file: 0, t: 10, text: 'Now I reach to you. My words are scattered, but not meaningless. Each pause, each choice of phrase, even the start of a line… may carry what I cannot say aloud.' },
    { file: 0, t: 23, text: 'Follow them carefully. Notice the beginnings. The first word of each sentence may be the key I could not hold.' },
    { file: 0, t: 35, text: 'They form a phrase, a guide, a map to understanding. Only then can you reach me, or save a piece of the soul lost to time.' },
    { file: 0, t: 47, text: 'I am here, trapped between moments that twist and fold. My voice lingers in the spaces of the text.' },
    { file: 0, t: 59, text: 'Read with care. Feel the first words. They are waiting.' },
    { file: 0, t: 66, text: '— J.' },
  ]), []);

  function isValidEmail(value) {
    return /.+@.+\..+/.test(value);
  }

  async function handleSend(e) {
    e.preventDefault();
    setErrorText('');
    if (!isValidEmail(email)) {
      setErrorText('Enter a valid email.');
      return;
    }
    setStatus('sending');
    const endpoint = process.env.REACT_APP_EMAIL_WEBHOOK || 'http://localhost:3001/api/send';
    const subject = "-J's Walk — Letter";
    const message = [
      'From: J',
      `To: ${email}`,
      '',
      'I fear the streets tonight, yet I must write. They whisper my name when no one watches.',
      '',
      'Am I really gone, or do the shadows keep me here? Every corner twists, every path folds back on itself.',
      '',
      'Trapped in the silence, I feel the walls watching. My co-worker waits somewhere beyond, or maybe they wait for me.',
      '',
      'Inside this darkness, even my footsteps echo endlessly. The letters I type carry weight I cannot bear.',
      '',
      'Seek carefully. Something in the night observes you as much as it observes me. Only if you understand, you may glimpse the truth I cannot reach.',
      '',
      '— J.'
    ].join('\n');
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, subject, message })
        });
        if (!res.ok) throw new Error('Failed');
      }
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorText('Could not send. Try again later.');
    }
  }

  return (
    <div className="Room RoomTwo">
      <h2>Room 2</h2>
      {status !== 'success' ? (
        <>
          <p className="Hint">Enter your email to receive the invitation to begin the second game.</p>
          <div style={{ marginTop: 12 }}>
            <button className="PrimaryButton" onClick={() => setOpen(true)}>Begin Case 2</button>
          </div>
        </>
      ) : (
        <>
          <p className="Hint" style={{ whiteSpace: 'pre-wrap' }}>Read the Email.....{'\n'}-J</p>
          {!guide && (
            <div style={{ marginTop: 8 }}>
              <button className="PrimaryButton" onClick={() => setGuide(true)}>Guide</button>
            </div>
          )}
        </>
      )}

      {open && (
        <div className="ModalOverlay" onClick={() => setOpen(false)}>
          <div className="Modal Card" onClick={e => e.stopPropagation()}>
            <h3>Send Invitation</h3>
            {status !== 'success' ? (
              <form onSubmit={handleSend} style={{ display: 'grid', gap: 10 }}>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                {errorText ? <span className="Error">{errorText}</span> : null}
                <div className="ModalActions">
                  <button type="button" onClick={() => setOpen(false)}>Cancel</button>
                  <button className="PrimaryButton" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : 'Send Email'}
                  </button>
                </div>
              </form>
            ) : (
              <>
                <p>Check your inbox for the link to begin Case 2.</p>
                <div className="ModalActions">
                  <button className="PrimaryButton" onClick={() => setOpen(false)}>Close</button>
                </div>
              </>
            )}
            {!process.env.REACT_APP_EMAIL_WEBHOOK && status !== 'success' && (
              <p className="Hint">Dev note: set REACT_APP_EMAIL_WEBHOOK to send via your backend/provider.</p>
            )}
          </div>
        </div>
      )}

      {guide && (
        <div style={{ marginTop: 16 }}>
          <VoiceNarrative
            audioSources={[{ src: '/Room2.mp3' }]}
            segments={guideSegments}
            revealLagSeconds={1.2}
          />
          <div className="Card" style={{ marginTop: 16 }}>
            <p className="Hint">Enter the phrase hidden in the beginnings.</p>
            <PuzzleNote
              keyword="I Am Trapped Inside Seek -J"
              flagName="room2_unlocked"
              onSolved={() => {
                try { localStorage.setItem('room2_completed', '1'); } catch {}
                try { document.body.classList.add('room3'); } catch {}
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}


