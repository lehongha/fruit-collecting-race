import React from 'react';
import { Player } from '../types/game';

interface GameOverProps {
  winner: Player | null;
  players: Player[];
  onRestart: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ winner, players, onRestart }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '20px',
          textAlign: 'center',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          maxWidth: '500px',
          width: '90%'
        }}
      >
        <h1 style={{ fontSize: '48px', margin: '0 0 20px 0', color: '#333' }}>
          🎉 Game Over! 🎉
        </h1>
        
        {winner ? (
          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ fontSize: '32px', color: winner.color, margin: '10px 0' }}>
              {winner.name} Wins! 🏆
            </h2>
            <div style={{ fontSize: '48px', margin: '20px 0' }}>
              {winner.targetFruit}
            </div>
            <div style={{ fontSize: '24px', color: '#666' }}>
              Final Score: {winner.score} points
            </div>
          </div>
        ) : (
          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ fontSize: '32px', color: '#666', margin: '10px 0' }}>
              It's a Tie! 🤝
            </h2>
          </div>
        )}

        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ fontSize: '24px', color: '#333', margin: '20px 0' }}>
            Final Scores:
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-around', gap: '20px' }}>
            {players.map((player) => (
              <div key={player.id} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '20px', color: player.color }}>
                  {player.name}
                </div>
                <div style={{ fontSize: '32px', fontWeight: 'bold' }}>
                  {player.score}
                </div>
                <div style={{ fontSize: '24px' }}>
                  {player.targetFruit}
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onRestart}
          style={{
            fontSize: '24px',
            padding: '15px 30px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#45a049';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#4CAF50';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Play Again! 🎮
        </button>
      </div>
    </div>
  );
};

export default GameOver; 