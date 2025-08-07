import { useEffect, useRef, useCallback } from 'react';
import { GameState, GameConfig, Fruit, Player } from '../types/game';

export const useGameLoop = (
  gameState: GameState,
  config: GameConfig,
  onUpdate: (fruits: Fruit[], players: Player[], timeLeft: number) => void,
  onGameOver: (winner: Player | null) => void
) => {
  const animationRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  const gameLoop = useCallback((currentTime: number) => {
    if (!gameState.isPlaying || gameState.isPaused) {
      animationRef.current = requestAnimationFrame(gameLoop);
      return;
    }

    const deltaTime = currentTime - lastTimeRef.current;
    lastTimeRef.current = currentTime;

    // Update fruits position
    const updatedFruits = gameState.fruits.map(fruit => ({
      ...fruit,
      y: fruit.y + fruit.speed * (deltaTime / 16.67) // Normalize to 60fps
    })).filter(fruit => fruit.y < config.screenHeight + 50);

    // Update time
    const newTimeLeft = Math.max(0, gameState.timeLeft - deltaTime / 1000);

    // Check for game over
    if (newTimeLeft <= 0) {
      const winner = gameState.players.reduce((prev, current) => 
        (prev.score > current.score) ? prev : current
      );
      onGameOver(winner);
      return;
    }

    onUpdate(updatedFruits, gameState.players, newTimeLeft);
    animationRef.current = requestAnimationFrame(gameLoop);
  }, [gameState, config, onUpdate, onGameOver]);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [gameLoop]);

  return animationRef;
}; 