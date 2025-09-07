import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="NotFound">
      <h2>Nothing but darkness here.</h2>
      <Link to="/">Return to the start</Link>
    </div>
  );
}


