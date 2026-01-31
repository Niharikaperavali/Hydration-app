import React from 'react';

const WaterBottle = ({ current, goal }) => {
  const percentage = Math.min((current / goal) * 100, 100);
  const fillHeight = percentage;

  return (
    <div style={styles.container}>
      <svg width="120" height="200" viewBox="0 0 120 200" style={styles.bottle}>
        {/* Bottle outline */}
        <defs>
          <linearGradient id="waterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        
        {/* Bottle cap */}
        <rect x="45" y="10" width="30" height="15" rx="3" fill="#94a3b8" />
        
        {/* Bottle body outline */}
        <path
          d="M 50 25 L 45 35 L 45 180 Q 45 190 55 190 L 65 190 Q 75 190 75 180 L 75 35 L 70 25 Z"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="3"
        />
        
        {/* Water fill */}
        <clipPath id="bottleClip">
          <path d="M 48 35 L 48 180 Q 48 187 55 187 L 65 187 Q 72 187 72 180 L 72 35 Z" />
        </clipPath>
        
        <rect
          x="48"
          y={35 + (145 * (100 - fillHeight) / 100)}
          width="24"
          height={(145 * fillHeight / 100)}
          fill="url(#waterGradient)"
          clipPath="url(#bottleClip)"
        >
          <animate
            attributeName="y"
            from="180"
            to={35 + (145 * (100 - fillHeight) / 100)}
            dur="1s"
            fill="freeze"
          />
          <animate
            attributeName="height"
            from="0"
            to={(145 * fillHeight / 100)}
            dur="1s"
            fill="freeze"
          />
        </rect>
        
        {/* Water surface animation */}
        {fillHeight > 0 && (
          <ellipse
            cx="60"
            cy={35 + (145 * (100 - fillHeight) / 100)}
            rx="12"
            ry="2"
            fill="#60a5fa"
            opacity="0.6"
          >
            <animate
              attributeName="ry"
              values="2;3;2"
              dur="2s"
              repeatCount="indefinite"
            />
          </ellipse>
        )}
      </svg>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  bottle: {
    filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))'
  }
};

export default WaterBottle;
