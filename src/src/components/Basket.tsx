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
        top: 'clamp(350px, 55vh, 450px)',
        width: 'clamp(50px, 10vw, 70px)',
        height: 'clamp(40px, 8vw, 50px)',
        backgroundColor: player.color,
        border: 'clamp(2px, 0.4vw, 3px) solid #fff',
        borderRadius: 'clamp(6px, 1.2vw, 8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 'clamp(14px, 2.5vw, 18px)',
        fontWeight: 'bold',
        color: '#fff',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
        boxShadow: isActive 
          ? '0 0 clamp(12px, 2.5vw, 15px) rgba(255,255,255,0.8), 0 3px 8px rgba(0,0,0,0.3)' 
          : '0 3px 8px rgba(0,0,0,0.3)',
        transition: 'all 0.3s ease',
        userSelect: 'none',
        pointerEvents: 'none',
        minWidth: '50px',
        minHeight: '40px',
        zIndex: 50
      }}
    >
      {player.targetFruit}
    </div>
  );
};

export default Basket; 