import React, { useState, useEffect, useCallback } from 'react';
import { GameState, GameConfig, Fruit, Player, FruitType } from './types/game';
import { useGameLoop } from './hooks/useGameLoop';
import { generateRandomFruit, checkCollision, playSound } from './utils/gameUtils';
import FruitComponent from './components/Fruit';
import Basket from './components/Basket';
import ControlButtons from './components/ControlButtons';
import ScoreBoard from './components/ScoreBoard';
import GameOver from './components/GameOver';
import StartScreen from './components/StartScreen';

const GAME_CONFIG: GameConfig = {
  gameDuration: 60,
  fruitSpawnRate: 2000,
  fruitFallSpeed: 2,
  basketSpeed: 10,
  screenWidth: typeof window !== 'undefined' ? window.innerWidth : 800,
  screenHeight: typeof window !== 'undefined' ? window.innerHeight : 600
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    isPlaying: false,
    isPaused: false,
    timeLeft: GAME_CONFIG.gameDuration,
    fruits: [],
    players: [],
    gameOver: false,
    winner: null,
    countdown: 3
  });

  const [showStartScreen, setShowStartScreen] = useState(true);

  // Initialize players
  const initializePlayers = useCallback((player1Fruit: FruitType, player2Fruit: FruitType) => {
    const player1: Player = {
      id: 1,
      name: 'Player 1',
      targetFruit: player1Fruit,
      basketX: 100,
      score: 0,
      color: '#ff6b6b'
    };

    const player2: Player = {
      id: 2,
      name: 'Player 2',
      targetFruit: player2Fruit,
      basketX: GAME_CONFIG.screenWidth - 180,
      score: 0,
      color: '#4ecdc4'
    };

    return [player1, player2];
  }, []);

  // Handle game start
  const handleGameStart = useCallback((player1Fruit: FruitType, player2Fruit: FruitType) => {
    const players = initializePlayers(player1Fruit, player2Fruit);
    setGameState(prev => ({
      ...prev,
      players,
      isPlaying: false,
      countdown: 3
    }));
    setShowStartScreen(false);
  }, [initializePlayers]);

  // Handle game restart
  const handleRestart = useCallback(() => {
    setGameState({
      isPlaying: false,
      isPaused: false,
      timeLeft: GAME_CONFIG.gameDuration,
      fruits: [],
      players: [],
      gameOver: false,
      winner: null,
      countdown: 3
    });
    setShowStartScreen(true);
  }, []);

  // Handle game over
  const handleGameOver = useCallback((winner: Player | null) => {
    setGameState(prev => ({
      ...prev,
      isPlaying: false,
      gameOver: true,
      winner
    }));
    try {
      playSound('win');
    } catch (error) {
      console.log('Audio not supported');
    }
  }, []);

  // Handle game update
  const handleGameUpdate = useCallback((fruits: Fruit[], players: Player[], timeLeft: number) => {
    setGameState(prev => ({
      ...prev,
      fruits,
      players,
      timeLeft
    }));
  }, []);

  // Handle player movement
  const handlePlayerMove = useCallback((playerId: number, direction: 'left' | 'right') => {
    setGameState(prev => ({
      ...prev,
      players: prev.players.map(player => {
        if (player.id === playerId) {
          const newX = direction === 'left' 
            ? Math.max(0, player.basketX - GAME_CONFIG.basketSpeed)
            : Math.min(GAME_CONFIG.screenWidth - 80, player.basketX + GAME_CONFIG.basketSpeed);
          return { ...player, basketX: newX };
        }
        return player;
      })
    }));
  }, []);

  // Handle fruit spawning
  useEffect(() => {
    if (!gameState.isPlaying) return;

    const spawnInterval = setInterval(() => {
      setGameState(prev => ({
        ...prev,
        fruits: [...prev.fruits, generateRandomFruit(GAME_CONFIG.screenWidth)]
      }));
    }, GAME_CONFIG.fruitSpawnRate);

    return () => clearInterval(spawnInterval);
  }, [gameState.isPlaying]);

  // Handle collision detection
  useEffect(() => {
    if (!gameState.isPlaying) return;

    const checkCollisions = () => {
      setGameState(prev => {
        const updatedFruits = [...prev.fruits];
        const updatedPlayers = [...prev.players];

        updatedFruits.forEach((fruit, fruitIndex) => {
          if (fruit.collected) return;

          updatedPlayers.forEach((player, playerIndex) => {
            if (checkCollision(fruit, player)) {
              updatedFruits[fruitIndex] = { ...fruit, collected: true };

              if (fruit.type === player.targetFruit) {
                updatedPlayers[playerIndex] = { ...player, score: player.score + 1 };
                try {
                  playSound('catch');
                } catch (error) {
                  console.log('Audio not supported');
                }
              } else {
                updatedPlayers[playerIndex] = { ...player, score: Math.max(0, player.score - 1) };
                try {
                  playSound('miss');
                } catch (error) {
                  console.log('Audio not supported');
                }
              }
            }
          });
        });

        return {
          ...prev,
          fruits: updatedFruits.filter(fruit => !fruit.collected),
          players: updatedPlayers
        };
      });
    };

    const collisionInterval = setInterval(checkCollisions, 100);
    return () => clearInterval(collisionInterval);
  }, [gameState.isPlaying]);

  // Handle countdown
  useEffect(() => {
    if (gameState.countdown > 0 && !gameState.isPlaying && !showStartScreen) {
      const countdownInterval = setInterval(() => {
        setGameState(prev => ({
          ...prev,
          countdown: prev.countdown - 1
        }));
      }, 1000);

      return () => clearInterval(countdownInterval);
    } else if (gameState.countdown === 0 && !gameState.isPlaying && !showStartScreen) {
      setGameState(prev => ({
        ...prev,
        isPlaying: true
      }));
    }
  }, [gameState.countdown, gameState.isPlaying, showStartScreen]);

  // Handle keyboard controls
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (!gameState.isPlaying) return;

      switch (event.key) {
        case 'a':
        case 'A':
          handlePlayerMove(1, 'left');
          break;
        case 'd':
        case 'D':
          handlePlayerMove(1, 'right');
          break;
        case 'ArrowLeft':
          handlePlayerMove(2, 'left');
          break;
        case 'ArrowRight':
          handlePlayerMove(2, 'right');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameState.isPlaying, handlePlayerMove]);

  // Use game loop
  useGameLoop(gameState, GAME_CONFIG, handleGameUpdate, handleGameOver);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      GAME_CONFIG.screenWidth = window.innerWidth;
      GAME_CONFIG.screenHeight = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (showStartScreen) {
    return <StartScreen onStart={handleGameStart} />;
  }

  if (gameState.gameOver) {
    return <GameOver winner={gameState.winner} players={gameState.players} onRestart={handleRestart} />;
  }

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        position: 'relative',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        overflow: 'hidden'
      }}
    >
      {/* Countdown overlay */}
      {gameState.countdown > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
        >
          <div
            style={{
              fontSize: '120px',
              fontWeight: 'bold',
              color: 'white',
              textShadow: '0 0 20px rgba(255,255,255,0.5)'
            }}
          >
            {gameState.countdown}
          </div>
        </div>
      )}

      {/* Score Board */}
      <ScoreBoard 
        players={gameState.players} 
        timeLeft={gameState.timeLeft} 
        isPlaying={gameState.isPlaying} 
      />

      {/* Fruits */}
      {gameState.fruits.map((fruit) => (
        <FruitComponent
          key={fruit.id}
          fruit={fruit}
          style={{
            left: fruit.x,
            top: fruit.y,
            transform: `rotate(${fruit.y * 0.1}deg)`
          }}
        />
      ))}

      {/* Baskets */}
      {gameState.players.map((player) => (
        <Basket
          key={player.id}
          player={player}
          isActive={gameState.isPlaying}
        />
      ))}

      {/* Control Buttons */}
      <ControlButtons
        side="left"
        onMoveLeft={() => handlePlayerMove(1, 'left')}
        onMoveRight={() => handlePlayerMove(1, 'right')}
        disabled={!gameState.isPlaying}
      />
      <ControlButtons
        side="right"
        onMoveLeft={() => handlePlayerMove(2, 'left')}
        onMoveRight={() => handlePlayerMove(2, 'right')}
        disabled={!gameState.isPlaying}
      />

      {/* Instructions */}
      {gameState.isPlaying && (
        <div
          style={{
            position: 'absolute',
            top: 'clamp(80px, 15vh, 120px)',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            padding: 'clamp(6px, 1.2vw, 10px) clamp(12px, 2.5vw, 16px)',
            borderRadius: 'clamp(6px, 1.2vw, 10px)',
            fontSize: 'clamp(10px, 2vw, 14px)',
            color: '#333',
            textAlign: 'center',
            boxShadow: '0 3px 8px rgba(0,0,0,0.2)',
            zIndex: 110,
            fontWeight: 'bold'
          }}
        >
          <div style={{ marginBottom: '2px' }}>Player 1: A/D keys or left buttons</div>
          <div>Player 2: Arrow keys or right buttons</div>
        </div>
      )}
    </div>
  );
};

export default App; 