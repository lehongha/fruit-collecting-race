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
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: 'clamp(10px, 2vw, 20px)'
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: 'clamp(20px, 4vw, 30px)',
          borderRadius: 'clamp(15px, 3vw, 25px)',
          textAlign: 'center',
          boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
          maxWidth: 'clamp(500px, 90vw, 700px)',
          width: '95%',
          maxHeight: 'clamp(400px, 85vh, 600px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <div>
          <h1 style={{ 
            fontSize: 'clamp(24px, 4vw, 36px)', 
            margin: '0 0 clamp(10px, 2vw, 15px) 0', 
            color: '#333',
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
          }}>
            🍎🍌🍓 Fruit Collecting Race! 🍊🍇🍉
          </h1>
          
          <p style={{ 
            fontSize: 'clamp(14px, 2.5vw, 18px)', 
            color: '#666', 
            marginBottom: 'clamp(15px, 3vw, 20px)',
            lineHeight: '1.3'
          }}>
            Choose your favorite fruits and start collecting!
          </p>

          <div style={{ 
            display: 'flex', 
            gap: 'clamp(15px, 3vw, 25px)', 
            justifyContent: 'center', 
            marginBottom: 'clamp(15px, 3vw, 20px)',
            flexWrap: 'wrap'
          }}>
            {/* Player 1 Selection */}
            <div style={{ textAlign: 'center', minWidth: 'clamp(200px, 40vw, 250px)' }}>
              <h3 style={{ 
                fontSize: 'clamp(16px, 3vw, 20px)', 
                color: '#ff6b6b', 
                margin: '0 0 clamp(8px, 1.5vw, 12px) 0',
                fontWeight: 'bold'
              }}>
                Player 1 🧒
              </h3>
              <div style={{ 
                display: 'flex', 
                gap: 'clamp(4px, 1vw, 6px)', 
                flexWrap: 'wrap', 
                justifyContent: 'center',
                maxWidth: 'clamp(220px, 45vw, 280px)'
              }}>
                {fruitOptions.map((fruit) => (
                  <button
                    key={fruit}
                    onClick={() => setPlayer1Fruit(fruit)}
                    style={{
                      fontSize: 'clamp(18px, 3.5vw, 24px)',
                      padding: 'clamp(6px, 1.5vw, 8px)',
                      border: player1Fruit === fruit ? '3px solid #ff6b6b' : '2px solid #ddd',
                      borderRadius: 'clamp(8px, 1.5vw, 10px)',
                      backgroundColor: player1Fruit === fruit ? '#ffe6e6' : 'white',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      minWidth: 'clamp(35px, 7vw, 45px)',
                      minHeight: 'clamp(35px, 7vw, 45px)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: player1Fruit === fruit ? '0 4px 12px rgba(255,107,107,0.3)' : '0 2px 6px rgba(0,0,0,0.1)'
                    }}
                    onMouseEnter={(e) => {
                      if (player1Fruit !== fruit) {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.boxShadow = '0 6px 16px rgba(255,107,107,0.2)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (player1Fruit !== fruit) {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.1)';
                      }
                    }}
                  >
                    {fruit}
                  </button>
                ))}
              </div>
            </div>

            {/* Player 2 Selection */}
            <div style={{ textAlign: 'center', minWidth: 'clamp(200px, 40vw, 250px)' }}>
              <h3 style={{ 
                fontSize: 'clamp(16px, 3vw, 20px)', 
                color: '#4ecdc4', 
                margin: '0 0 clamp(8px, 1.5vw, 12px) 0',
                fontWeight: 'bold'
              }}>
                Player 2 👧
              </h3>
              <div style={{ 
                display: 'flex', 
                gap: 'clamp(4px, 1vw, 6px)', 
                flexWrap: 'wrap', 
                justifyContent: 'center',
                maxWidth: 'clamp(220px, 45vw, 280px)'
              }}>
                {fruitOptions.map((fruit) => (
                  <button
                    key={fruit}
                    onClick={() => setPlayer2Fruit(fruit)}
                    style={{
                      fontSize: 'clamp(18px, 3.5vw, 24px)',
                      padding: 'clamp(6px, 1.5vw, 8px)',
                      border: player2Fruit === fruit ? '3px solid #4ecdc4' : '2px solid #ddd',
                      borderRadius: 'clamp(8px, 1.5vw, 10px)',
                      backgroundColor: player2Fruit === fruit ? '#e6f7f5' : 'white',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      minWidth: 'clamp(35px, 7vw, 45px)',
                      minHeight: 'clamp(35px, 7vw, 45px)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: player2Fruit === fruit ? '0 4px 12px rgba(78,205,196,0.3)' : '0 2px 6px rgba(0,0,0,0.1)'
                    }}
                    onMouseEnter={(e) => {
                      if (player2Fruit !== fruit) {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.boxShadow = '0 6px 16px rgba(78,205,196,0.2)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (player2Fruit !== fruit) {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.1)';
                      }
                    }}
                  >
                    {fruit}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 'clamp(10px, 2vw, 15px)' }}>
          <h3 style={{ 
            fontSize: 'clamp(14px, 2.5vw, 16px)', 
            color: '#333', 
            margin: '0 0 clamp(6px, 1vw, 8px) 0',
            fontWeight: 'bold'
          }}>
            How to Play:
          </h3>
          <ul style={{ 
            textAlign: 'left', 
            fontSize: 'clamp(11px, 2vw, 13px)', 
            color: '#666', 
            lineHeight: '1.4',
            maxWidth: 'clamp(400px, 80vw, 500px)',
            margin: '0 auto',
            paddingLeft: 'clamp(15px, 3vw, 20px)'
          }}>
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
            fontSize: 'clamp(16px, 3vw, 20px)',
            padding: 'clamp(10px, 2vw, 15px) clamp(20px, 4vw, 30px)',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: 'clamp(12px, 2.5vw, 15px)',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 6px 20px rgba(76,175,80,0.3)',
            transition: 'all 0.3s ease',
            minWidth: 'clamp(150px, 30vw, 200px)',
            alignSelf: 'center'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#45a049';
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(76,175,80,0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#4CAF50';
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(76,175,80,0.3)';
          }}
        >
          Start Game! 🚀
        </button>
      </div>
    </div>
  );
};

export default StartScreen; 