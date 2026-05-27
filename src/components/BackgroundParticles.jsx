import React, { useCallback } from 'react';
import { useEffect, useState } from 'react';

const BackgroundParticles = () => {
  const [particles, setParticles] = useState([]);
  
  const createParticle = useCallback(() => {
    const size = Math.random() * 8 + 4;
    return {
      id: Math.random(),
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size,
      velocityX: (Math.random() - 0.5) * 1,
      velocityY: (Math.random() - 0.5) * 1,
      opacity: Math.random() * 0.5 + 0.2,
    };
  }, []);

  useEffect(() => {
    const particleCount = Math.min(Math.floor(window.innerWidth * 0.08), 80);
    const initialParticles = Array.from({ length: particleCount }, createParticle);
    setParticles(initialParticles);

    let animationFrameId;
    const animate = () => {
      setParticles(currentParticles => 
        currentParticles.map(particle => {
          let newX = particle.x + particle.velocityX;
          let newY = particle.y + particle.velocityY;

          if (newX <= 0 || newX >= window.innerWidth) {
            particle.velocityX *= -1;
            newX = particle.x;
          }
          if (newY <= 0 || newY >= window.innerHeight) {
            particle.velocityY *= -1;
            newY = particle.y;
          }

          return {
            ...particle,
            x: newX,
            y: newY,
          };
        })
      );
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      setParticles(prevParticles => {
        const particleCount = Math.min(Math.floor(window.innerWidth * 0.08), 80);
        if (prevParticles.length < particleCount) {
          const newParticles = Array.from(
            { length: particleCount - prevParticles.length },
            createParticle
          );
          return [...prevParticles, ...newParticles];
        }
        return prevParticles.slice(0, particleCount);
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [createParticle]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-primary/30"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            transform: `translate(${particle.x}px, ${particle.y}px)`,
            opacity: particle.opacity,
            transition: 'transform 0.1s linear',
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundParticles;