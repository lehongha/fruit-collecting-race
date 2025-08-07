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
    width: 'clamp(50px, 10vw, 70px)',
    height: 'clamp(50px, 10vw, 70px)',
    fontSize: 'clamp(16px, 3vw, 24px)',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '50%',
    backgroundColor: disabled ? '#ccc' : '#4CAF50',
    color: 'white',
    cursor: disabled ? 'not-allowed' : 'pointer',
    margin: 'clamp(3px, 0.8vw, 6px)',
    boxShadow: disabled ? '0 2px 6px rgba(0,0,0,0.2)' : '0 4px 12px rgba(76,175,80,0.3)',
    transition: 'all 0.3s ease',
    userSelect: 'none',
    touchAction: 'manipulation',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '50px',
    minHeight: '50px'
  };

  const containerStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: 'clamp(8px, 1.5vw, 15px)',
    display: 'flex',
    gap: 'clamp(8px, 1.5vw, 12px)',
    ...(side === 'left' ? { left: 'clamp(8px, 1.5vw, 15px)' } : { right: 'clamp(8px, 1.5vw, 15px)' })
  };

  const handleButtonPress = (action: () => void) => {
    if (!disabled) {
      action();
    }
  };

  return (
    <div style={containerStyle}>
      <button
        style={{
          ...buttonStyle,
          transform: 'rotate(-90deg)'
        }}
        onClick={() => handleButtonPress(onMoveLeft)}
        disabled={disabled}
        onTouchStart={(e) => {
          e.preventDefault();
          handleButtonPress(onMoveLeft);
        }}
        onMouseEnter={(e) => {
          if (!disabled) {
            e.currentTarget.style.transform = 'rotate(-90deg) scale(1.1)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(76,175,80,0.4)';
          }
        }}
        onMouseLeave={(e) => {
          if (!disabled) {
            e.currentTarget.style.transform = 'rotate(-90deg) scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(76,175,80,0.3)';
          }
        }}
      >
        ←
      </button>
      <button
        style={{
          ...buttonStyle,
          transform: 'rotate(90deg)'
        }}
        onClick={() => handleButtonPress(onMoveRight)}
        disabled={disabled}
        onTouchStart={(e) => {
          e.preventDefault();
          handleButtonPress(onMoveRight);
        }}
        onMouseEnter={(e) => {
          if (!disabled) {
            e.currentTarget.style.transform = 'rotate(90deg) scale(1.1)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(76,175,80,0.4)';
          }
        }}
        onMouseLeave={(e) => {
          if (!disabled) {
            e.currentTarget.style.transform = 'rotate(90deg) scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(76,175,80,0.3)';
          }
        }}
      >
        →
      </button>
    </div>
  );
};

export default ControlButtons; 