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
        fontSize: '40px',
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none',
        pointerEvents: 'none',
        ...style
      }}
    >
      {fruit.type}
    </div>
  );
};

export default Fruit; 