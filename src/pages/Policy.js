import React from 'react';
import { Link } from 'react-router-dom';

export default function Policy() {
  return (
    <div className="Policy">
      <div className="Card">
        <h2>Case Initiation Policy</h2>
        <p>
          The building is quiet now. It listens. If you start the timer, the doors seal, the lights dim, and
          something old will notice you. Do not begin if you value calm sleep, steady hands, or the certainty
          that the whisper behind you is only the air.
        </p>
        <ul>
          <li>This experience runs for exactly 60 minutes. No pauses. No restarts.</li>
          <li>When time begins, the house begins. You proceed at your own risk.</li>
          <li>Things you hear, see, or think you see are yours alone to bear.</li>
          <li>Anything that happens to you is not our concern—nor will it be yours for long.</li>
        </ul>
        <p className="Hint">If your heart is steady and your curiosity unkind, proceed to Systems.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link className="PrimaryButton" to="/systems">Go to Systems</Link>
        </div>
      </div>
    </div>
  );
}


