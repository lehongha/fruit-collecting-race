import React, { useState } from 'react';
import { FruitType } from '../types/game';

interface StartScreenProps {
  onStart: (player1Fruit: FruitType, player2Fruit: FruitType) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [player1Fruit, setPlayer1Fruit] = useState<FruitType>(FruitType.APPLE);
  const [player2Fruit, setPlayer2Fruit] = useState<FruitType>(FruitType.BANANA);

  const fruitOptions = Object.values(FruitType);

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
          maxWidth: '600px',
          width: '90%'
        }}
      >
        <h1 style={{ fontSize: '48px', margin: '0 0 30px 0', color: '#333' }}>
          🍎🍌🍓 Fruit Collecting Race! 🍊🍇🍉
        </h1>
        
        <p style={{ fontSize: '20px', color: '#666', marginBottom: '40px' }}>
          Choose your favorite fruits and start collecting!
        </p>

        <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', marginBottom: '40px' }}>
          {/* Player 1 Selection */}
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: '24px', color: '#ff6b6b', margin: '0 0 20px 0' }}>
              Player 1 🧒
            </h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {fruitOptions.map((fruit) => (
                <button
                  key={fruit}
                  onClick={() => setPlayer1Fruit(fruit)}
                  style={{
                    fontSize: '32px',
                    padding: '10px',
                    border: player1Fruit === fruit ? '4px solid #ff6b6b' : '2px solid #ddd',
                    borderRadius: '10px',
                    backgroundColor: player1Fruit === fruit ? '#ffe6e6' : 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {fruit}
                </button>
              ))}
            </div>
          </div>

          {/* Player 2 Selection */}
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: '24px', color: '#4ecdc4', margin: '0 0 20px 0' }}>
              Player 2 👧
            </h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {fruitOptions.map((fruit) => (
                <button
                  key={fruit}
                  onClick={() => setPlayer2Fruit(fruit)}
                  style={{
                    fontSize: '32px',
                    padding: '10px',
                    border: player2Fruit === fruit ? '4px solid #4ecdc4' : '2px solid #ddd',
                    borderRadius: '10px',
                    backgroundColor: player2Fruit === fruit ? '#e6f7f5' : 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {fruit}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ fontSize: '20px', color: '#333', margin: '0 0 15px 0' }}>
            How to Play:
          </h3>
          <ul style={{ textAlign: 'left', fontSize: '16px', color: '#666', lineHeight: '1.6' }}>
            <li>🎮 Use the arrow buttons to move your basket</li>
            <li>🍎🍌🍓 Catch only your assigned fruit type</li>
            <li>✅ +1 point for correct fruit, -1 for wrong fruit</li>
            <li>⏰ Game lasts 60 seconds</li>
            <li>🏆 Player with highest score wins!</li>
          </ul>
        </div>

        <button
          onClick={() => onStart(player1Fruit, player2Fruit)}
          style={{
            fontSize: '28px',
            padding: '20px 40px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '15px',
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
          Start Game! 🚀
        </button>
      </div>
    </div>
  );
};

export default StartScreen; 