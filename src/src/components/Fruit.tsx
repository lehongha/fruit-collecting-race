import React from 'react';
import { Fruit as FruitType } from '../types/game';

interface FruitProps {
  fruit: FruitType;
  style: React.CSSProperties;
}

const Fruit: React.FC<FruitProps> = ({ fruit, style }) => {
  return (
    <div
      style={{
        position: 'absolute',
        fontSize: 'clamp(20px, 4vw, 32px)',
        width: 'clamp(25px, 5vw, 35px)',
        height: 'clamp(25px, 5vw, 35px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none',
        pointerEvents: 'none',
        zIndex: 40,
        filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))',
        ...style
      }}
    >
      {fruit.type}
    </div>
  );
};

export default Fruit; 