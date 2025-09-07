import React, { useState } from 'react';
import { useGame } from '../context/GameContext';

export default function PuzzleNote({ keyword = 'silence', flagName = 'room1_unlocked', onSolved }) {
  const { setFlag } = useGame();
  const [input, setInput] = useState('');
  const [status, setStatus] = useState(null);

  function normalize(value) {
    return String(value).toLowerCase().replace(/[\s-]+/g, '').trim();
  }

  function handleSubmit(e) {
    e.preventDefault();
    const attempt = normalize(input);
    const target = normalize(keyword);
    if (attempt && attempt === target) {
      setStatus('correct');
      setFlag(flagName, true);
      if (typeof onSolved === 'function') onSolved();
    } else {
      setStatus('wrong');
    }
  }

  return (
    <div className="PuzzleNote">
      <h4>Keyword Gate</h4>
      <form onSubmit={handleSubmit}>
        <input
          aria-label="keyword"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="enter keyword"
        />
        <button type="submit">Submit</button>
      </form>
      {status === 'correct' && <p className="Success">Path opens.</p>}
      {status === 'wrong' && <p className="Error">That word does not belong here.</p>}
    </div>
  );
}


