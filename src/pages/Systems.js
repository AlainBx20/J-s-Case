import React, { useState } from 'react';
import { useGame } from '../context/GameContext';

export default function Systems() {
  const { timerStarted, startTimer, remainingMs, isExpired, timerLocked } = useGame();
  const [confirmOpen, setConfirmOpen] = useState(false);

  function format(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  return (
    <div className="Systems">
      <h2>Systems Control</h2>
      {process.env.REACT_APP_DEV_RESET === '1' && (
        <div style={{ marginBottom: 12 }}>
          <button onClick={() => {
            try {
              localStorage.removeItem('game_timer_started');
              localStorage.removeItem('game_start_ts');
              localStorage.removeItem('game_total_ms');
              localStorage.removeItem('game_timer_lock');
              localStorage.removeItem('game_inventory');
              localStorage.removeItem('game_flags');
              localStorage.removeItem('ambient_wanted');
              localStorage.removeItem('room1_completed');
            } catch {}
            window.location.reload();
          }}>DEV: Reset Game State</button>
        </div>
      )}
      {!timerStarted ? (
        <div className="Card">
          <p>This case uses a device-locked 60:00 timer. Starting cannot be undone.</p>
          <button className="PrimaryButton" onClick={() => setConfirmOpen(true)} disabled={timerLocked}>Start Global Timer</button>
        </div>
      ) : (
        <div className="Card">
          <p>Time Remaining: <strong>{format(remainingMs)}</strong></p>
          {isExpired ? <p className="Error">Time's up!</p> : null}
          <p className="Hint">Timer is locked. Restart is not permitted.</p>
        </div>
      )}

      {confirmOpen && (
        <div className="ModalOverlay">
          <div className="Modal Card">
            <h3>Begin this case?</h3>
            <p>Once started, you have 60:00. You cannot restart or pause.</p>
            <div className="ModalActions">
              <button onClick={() => { setConfirmOpen(false); startTimer(); if (window.__ambientPlay) { window.__ambientPlay(); } }} className="PrimaryButton">Yes, begin</button>
              <button onClick={() => setConfirmOpen(false)}>No, cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


