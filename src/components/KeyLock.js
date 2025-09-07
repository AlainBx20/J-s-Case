import React, { useMemo, useState } from 'react';
import { useGame } from '../context/GameContext';

export default function KeyLock({ combo = '3514', flagName = 'room3_unlocked', onSolved }) {
  const { setFlag } = useGame();
  const [digits, setDigits] = useState([0, 0, 0, 0]);
  const [status, setStatus] = useState(null);
  const comboArr = useMemo(() => combo.split('').map(c => Number(c)), [combo]);

  function nudge(index, delta) {
    setDigits(prev => {
      const next = [...prev];
      const v = ((next[index] + delta) % 10 + 10) % 10;
      next[index] = v;
      return next;
    });
  }

  function handleUnlock() {
    const isMatch = digits.every((d, i) => d === comboArr[i]);
    if (isMatch) {
      setStatus('correct');
      setFlag(flagName, true);
      if (typeof onSolved === 'function') onSolved();
    } else {
      setStatus('wrong');
    }
  }

  return (
    <div className="KeyLock">
      <div className="LockBody">
        {digits.map((value, i) => (
          <div key={i} className="Tumbler">
            <button aria-label={`up-${i}`} className="TumblerBtn" onClick={() => nudge(i, 1)}>▲</button>
            <div className="Wheel">
              <div
                className="WheelInner"
                style={{ transform: `rotateX(${value * -36}deg)` }}
              >
                {Array.from({ length: 10 }).map((_, n) => (
                  <div key={n} className="Face" style={{ transform: `rotateX(${n * 36}deg) translateZ(22px)` }}>
                    {n}
                  </div>
                ))}
              </div>
            </div>
            <button aria-label={`down-${i}`} className="TumblerBtn" onClick={() => nudge(i, -1)}>▼</button>
          </div>
        ))}
      </div>
      <div className="LockActions">
        <button className="PrimaryButton" onClick={handleUnlock}>Unlock</button>
      </div>
      {status === 'correct' && <p className="Success">Unlocked.</p>}
      {status === 'wrong' && <p className="Error">Incorrect sequence.</p>}
    </div>
  );
}


