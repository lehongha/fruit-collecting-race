import React from 'react';
import { Player } from '../types/game';

interface ScoreBoardProps {
  players: Player[];
  timeLeft: number;
  isPlaying: boolean;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ players, timeLeft, isPlaying }) => {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '40px',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        padding: '15px 30px',
        borderRadius: '20px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
        fontSize: '24px',
        fontWeight: 'bold',
        color: '#333'
      }}
    >
      {/* Player 1 Score */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '20px', color: players[0]?.color }}>
          Player 1
        </div>
        <div style={{ fontSize: '32px', fontWeight: 'bold' }}>
          {players[0]?.score || 0}
        </div>
        <div style={{ fontSize: '28px' }}>
          {players[0]?.targetFruit}
        </div>
      </div>

      {/* Timer */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '20px', color: '#666' }}>
          Time
        </div>
        <div 
          style={{ 
            fontSize: '32px', 
            fontWeight: 'bold',
            color: timeLeft <= 10 ? '#ff4444' : '#333'
          }}
        >
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Player 2 Score */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '20px', color: players[1]?.color }}>
          Player 2
        </div>
        <div style={{ fontSize: '32px', fontWeight: 'bold' }}>
          {players[1]?.score || 0}
        </div>
        <div style={{ fontSize: '28px' }}>
          {players[1]?.targetFruit}
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard; 