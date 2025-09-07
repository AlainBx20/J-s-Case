import React from 'react';
import { useGame } from '../context/GameContext';

export default function Inventory() {
  const { inventory } = useGame();

  return (
    <div className="Inventory">
      <h3>Inventory</h3>
      {inventory.length === 0 ? (
        <p className="InventoryEmpty">Empty</p>
      ) : (
        <ul>
          {inventory.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}


