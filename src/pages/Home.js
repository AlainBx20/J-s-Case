import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="Home">
      <h1>The Door Locks Behind You</h1>
      <p>You wake up in a small room. A note lies on the table.</p>
      <Link className="PrimaryButton" to="/room-1">Look around the room</Link>
    </div>
  );
}


