import React from 'react';

interface ControlButtonsProps {
  side: 'left' | 'right';
  onMoveLeft: () => void;
  onMoveRight: () => void;
  disabled: boolean;
}

const ControlButtons: React.FC<ControlButtonsProps> = ({ 
  side, 
  onMoveLeft, 
  onMoveRight, 
  disabled 
}) => {
  const buttonStyle: React.CSSProperties = {
    width: '80px',
    height: '80px',
    fontSize: '32px',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '50%',
    backgroundColor: disabled ? '#ccc' : '#4CAF50',
    color: 'white',
    cursor: disabled ? 'not-allowed' : 'pointer',
    margin: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
    transition: 'all 0.2s ease',
    userSelect: 'none',
    touchAction: 'manipulation'
  };

  const containerStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: '20px',
    display: 'flex',
    gap: '20px',
    ...(side === 'left' ? { left: '20px' } : { right: '20px' })
  };

  return (
    <div style={containerStyle}>
      <button
        style={{
          ...buttonStyle,
          transform: 'rotate(-90deg)'
        }}
        onClick={onMoveLeft}
        disabled={disabled}
        onTouchStart={(e) => {
          e.preventDefault();
          if (!disabled) onMoveLeft();
        }}
      >
        ←
      </button>
      <button
        style={{
          ...buttonStyle,
          transform: 'rotate(90deg)'
        }}
        onClick={onMoveRight}
        disabled={disabled}
        onTouchStart={(e) => {
          e.preventDefault();
          if (!disabled) onMoveRight();
        }}
      >
        →
      </button>
    </div>
  );
};

export default ControlButtons; 