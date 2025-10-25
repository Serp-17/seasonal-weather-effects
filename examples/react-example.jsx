import React, { useEffect, useState } from 'react';
import { initSeasonalEffect } from 'seasonal-effects';

function SeasonalApp() {
  const [effect, setEffect] = useState(null);
  const [effectType, setEffectType] = useState('snow');

  useEffect(() => {
    const newEffect = initSeasonalEffect({
      type: effectType,
      density: 'high',
      size: 14,
      speed: 1,
      wind: 0.3
    });

    setEffect(newEffect);

    return () => {
      if (newEffect) {
        newEffect.destroy();
      }
    };
  }, [effectType]);

  const changeEffect = (type) => {
    setEffectType(type);
  };

  const pauseEffect = () => {
    if (effect) effect.pause();
  };

  const resumeEffect = () => {
    if (effect) effect.resume();
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      color: 'white'
    }}>
      <h1>React + Seasonal Effects</h1>
      
      <div style={{ margin: '20px 0' }}>
        <button onClick={() => changeEffect('snow')} style={{ margin: '5px' }}>
          Snow Effect
        </button>
        <button onClick={() => changeEffect('leaves')} style={{ margin: '5px' }}>
          Leaves Effect
        </button>
        <button onClick={pauseEffect} style={{ margin: '5px' }}>
          Pause
        </button>
        <button onClick={resumeEffect} style={{ margin: '5px' }}>
          Resume
        </button>
      </div>

      <div style={{ 
        background: 'rgba(255, 255, 255, 0.1)', 
        padding: '20px', 
        borderRadius: '10px',
        backdropFilter: 'blur(10px)'
      }}>
        <h2>Current Effect: {effectType}</h2>
        <p>This React component demonstrates how to use seasonal effects with React hooks.</p>
        <p>The effect automatically cleans up when the component unmounts.</p>
      </div>
    </div>
  );
}

export default SeasonalApp;
