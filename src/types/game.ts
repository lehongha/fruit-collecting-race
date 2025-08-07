export enum FruitType {
  APPLE = '🍎',
  BANANA = '🍌',
  STRAWBERRY = '🍓',
  ORANGE = '🍊',
  GRAPE = '🍇',
  WATERMELON = '🍉'
}

export interface Fruit {
  id: string;
  type: FruitType;
  x: number;
  y: number;
  speed: number;
  collected: boolean;
}

export interface Player {
  id: number;
  name: string;
  targetFruit: FruitType;
  basketX: number;
  score: number;
  color: string;
}

export interface GameState {
  isPlaying: boolean;
  isPaused: boolean;
  timeLeft: number;
  fruits: Fruit[];
  players: Player[];
  gameOver: boolean;
  winner: Player | null;
  countdown: number;
}

export interface GameConfig {
  gameDuration: number;
  fruitSpawnRate: number;
  fruitFallSpeed: number;
  basketSpeed: number;
  screenWidth: number;
  screenHeight: number;
} 