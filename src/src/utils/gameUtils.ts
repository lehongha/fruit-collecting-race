import { FruitType, Fruit, Player } from '../types/game';

export const FRUIT_TYPES = Object.values(FruitType);

export const generateRandomFruit = (screenWidth: number): Fruit => {
  const randomType = FRUIT_TYPES[Math.floor(Math.random() * FRUIT_TYPES.length)];
  return {
    id: Math.random().toString(36).substr(2, 9),
    type: randomType,
    x: Math.random() * (screenWidth - 50),
    y: -50,
    speed: 1 + Math.random() * 2,
    collected: false
  };
};

export const checkCollision = (fruit: Fruit, player: Player, basketWidth: number = 80, basketHeight: number = 60): boolean => {
  const basketLeft = player.basketX;
  const basketRight = player.basketX + basketWidth;
  const basketTop = 500; // Fixed basket Y position
  const basketBottom = basketTop + basketHeight;

  return (
    fruit.x < basketRight &&
    fruit.x + 40 > basketLeft &&
    fruit.y < basketBottom &&
    fruit.y + 40 > basketTop
  );
};

export const playSound = (type: 'catch' | 'miss' | 'win') => {
  // Simple sound feedback using Web Audio API
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  switch (type) {
    case 'catch':
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1);
      break;
    case 'miss':
      oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.2);
      break;
    case 'win':
      oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.1);
      oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.2);
      break;
  }

  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.3);
};

export const getRandomFruitType = (): FruitType => {
  return FRUIT_TYPES[Math.floor(Math.random() * FRUIT_TYPES.length)];
}; 