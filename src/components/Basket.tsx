import React from 'react';
import { Player } from '../types/game';

interface BasketProps {
  player: Player;
  isActive: boolean;
}

const Basket: React.FC<BasketProps> = ({ player, isActive }) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: player.basketX,
        top: 500,
        width: '80px',
        height: '60px',
        backgroundColor: player.color,
        border: '4px solid #fff',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        fontWeight: 'bold',
        color: '#fff',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
        boxShadow: isActive ? '0 0 20px rgba(255,255,255,0.8)' : '0 4px 8px rgba(0,0,0,0.3)',
        transition: 'all 0.2s ease',
        userSelect: 'none',
        pointerEvents: 'none'
      }}
    >
      {player.targetFruit}
    </div>
  );
};

export default Basket; 