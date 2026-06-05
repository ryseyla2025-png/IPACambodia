import React, { useEffect, useState } from 'react';
import ReactConfetti from 'react-confetti';

export const ConfettiEffect: React.FC<{ duration?: number }> = ({ duration = 3000 }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <ReactConfetti 
        width={window.innerWidth} 
        height={window.innerHeight} 
        recycle={false}
        numberOfPieces={200}
        gravity={0.2}
      />
    </div>
  );
};
