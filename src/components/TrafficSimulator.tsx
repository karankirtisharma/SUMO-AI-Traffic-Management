import React, { useEffect, useRef } from 'react';

const TrafficSimulator: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create iframe to load the simulation.html file directly
    const iframe = document.createElement('iframe');
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = 'none';
    iframe.style.borderRadius = '12px';
    iframe.style.overflow = 'hidden';
    
    // Load the simulation.html file directly from the public folder
    iframe.src = '/simulation.html';

    containerRef.current.appendChild(iframe);

    return () => {
      if (containerRef.current && iframe) {
        containerRef.current.removeChild(iframe);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full relative overflow-hidden rounded-xl shadow-inner"
      style={{ minHeight: '400px' }}
    />
  );
};

export default TrafficSimulator;
