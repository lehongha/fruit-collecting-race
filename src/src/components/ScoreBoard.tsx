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
        top: 'clamp(5px, 1vw, 10px)',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: 'clamp(10px, 2vw, 20px)',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        padding: 'clamp(6px, 1.5vw, 10px) clamp(12px, 2.5vw, 20px)',
        borderRadius: 'clamp(10px, 2vw, 15px)',
        boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
        fontSize: 'clamp(12px, 2.5vw, 18px)',
        fontWeight: 'bold',
        color: '#333',
        flexWrap: 'wrap',
        justifyContent: 'center',
        maxWidth: 'clamp(300px, 95vw, 600px)',
        zIndex: 95
      }}
    >
      {/* Player 1 Score */}
      <div style={{ 
        textAlign: 'center',
        minWidth: 'clamp(80px, 20vw, 120px)'
      }}>
        <div style={{ 
          fontSize: 'clamp(10px, 2vw, 14px)', 
          color: players[0]?.color || '#ff6b6b',
          fontWeight: 'bold',
          marginBottom: '2px'
        }}>
          Player 1
        </div>
        <div style={{ 
          fontSize: 'clamp(14px, 3vw, 20px)', 
          fontWeight: 'bold',
          color: '#333'
        }}>
          {players[0]?.score || 0}
        </div>
        <div style={{ 
          fontSize: 'clamp(12px, 2.5vw, 16px)',
          marginTop: '2px'
        }}>
          {players[0]?.targetFruit || '🍎'}
        </div>
      </div>

      {/* Timer */}
      <div style={{ 
        textAlign: 'center',
        minWidth: 'clamp(70px, 15vw, 100px)'
      }}>
        <div style={{ 
          fontSize: 'clamp(10px, 2vw, 14px)', 
          color: '#666',
          fontWeight: 'bold',
          marginBottom: '2px'
        }}>
          Time
        </div>
        <div 
          style={{ 
            fontSize: 'clamp(14px, 3vw, 20px)', 
            fontWeight: 'bold',
            color: timeLeft <= 10 ? '#ff4444' : '#333',
            textShadow: timeLeft <= 10 ? '0 0 8px rgba(255,68,68,0.5)' : 'none',
            animation: timeLeft <= 10 ? 'pulse 1s infinite' : 'none'
          }}
        >
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Player 2 Score */}
      <div style={{ 
        textAlign: 'center',
        minWidth: 'clamp(80px, 20vw, 120px)'
      }}>
        <div style={{ 
          fontSize: 'clamp(10px, 2vw, 14px)', 
          color: players[1]?.color || '#4ecdc4',
          fontWeight: 'bold',
          marginBottom: '2px'
        }}>
          Player 2
        </div>
        <div style={{ 
          fontSize: 'clamp(14px, 3vw, 20px)', 
          fontWeight: 'bold',
          color: '#333'
        }}>
          {players[1]?.score || 0}
        </div>
        <div style={{ 
          fontSize: 'clamp(12px, 2.5vw, 16px)',
          marginTop: '2px'
        }}>
          {players[1]?.targetFruit || '🍌'}
        </div>
      </div>

      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }
        `}
      </style>
    </div>
  );
};

export default ScoreBoard; 