import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SPEED_SCALE = 50;
const NUM_ASTEROIDS = 200;
const SUN_BASE_RADIUS = 20;

function BG({ onLoadingComplete }) {
  const canvasRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simple loading timer
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (onLoadingComplete) onLoadingComplete();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Get device pixel ratio for crisp rendering on high-DPI displays
    const dpr = window.devicePixelRatio || 1;
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    
    // Set canvas size accounting for device pixel ratio
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    
    // Scale context for crisp rendering
    ctx.scale(dpr, dpr);

    const planets = [
      { radius: 4, distance: 50, speed: 0.04 * SPEED_SCALE, color: '#b0b0b0' },
      { radius: 6, distance: 80, speed: 0.02 * SPEED_SCALE, color: '#d4af37' },
      { radius: 7, distance: 120, speed: 0.015 * SPEED_SCALE, color: '#1e90ff' },
      { radius: 4, distance: 160, speed: 0.012 * SPEED_SCALE, color: '#ff4500' },
      { radius: 15, distance: 220, speed: 0.009 * SPEED_SCALE, color: '#f4a460' },
      { radius: 12, distance: 300, speed: 0.007 * SPEED_SCALE, color: '#f7c873' },
      { radius: 10, distance: 380, speed: 0.005 * SPEED_SCALE, color: '#40e0d0' },
      { radius: 9, distance: 450, speed: 0.004 * SPEED_SCALE, color: '#4169e1' },
    ];

    const maxOrbitRadius = Math.max(...planets.map(p => p.distance));
    const padding = 40;

    function getScale(w, h) {
      return Math.min(w, h) / (2 * (maxOrbitRadius + padding));
    }

    let scale = getScale(width, height);

    const asteroidBelt = [];
    for (let i = 0; i < NUM_ASTEROIDS; i++) {
      const distance = 180 + Math.random() * 10;  
      const radius = Math.random() * 2 + 1;  
      const angle = Math.random() * Math.PI * 2;
      asteroidBelt.push({
        radius,
        distance,
        angle,
        speed: 0.01 * SPEED_SCALE,  
        color: 'rgba(200, 200, 200, 0.8)',
      });
    }

    let stars = [];
    for (let i = 0; i < 300; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5,
      });
    }

    let angle = 0;
    const planetAngles = planets.map(() => Math.random() * Math.PI * 2);

    function resizeCanvas() {
      const newDpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      
      canvas.width = width * newDpr;
      canvas.height = height * newDpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(newDpr, newDpr);

      scale = getScale(width, height);

      stars = stars.map(star => ({
        ...star,
        x: Math.random() * width,
        y: Math.random() * height,
      }));
    }

    function drawSolarSystem() {
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = 'rgba(20, 20, 50, 1)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.beginPath();
      ctx.arc(width / 2, height / 2, Math.max(SUN_BASE_RADIUS * scale, 8), 0, Math.PI * 2);
      ctx.fillStyle = '#ffdd57';
      ctx.fill();

      planets.forEach((planet, index) => {
        const orbitRadius = planet.distance * scale;
        const startAngle = planetAngles[index];
        const planetX = width / 2 + Math.cos(startAngle + angle * planet.speed) * orbitRadius;
        const planetY = height / 2 + Math.sin(startAngle + angle * planet.speed) * orbitRadius;

        ctx.beginPath();
        ctx.arc(width / 2, height / 2, orbitRadius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(planetX, planetY, Math.max(planet.radius * scale, 2), 0, Math.PI * 2);
        ctx.fillStyle = planet.color;
        ctx.fill();
      });

      asteroidBelt.forEach(asteroid => {
        const x = width / 2 + Math.cos(asteroid.angle + angle * asteroid.speed) * asteroid.distance * scale;
        const y = height / 2 + Math.sin(asteroid.angle + angle * asteroid.speed) * asteroid.distance * scale;

        ctx.beginPath();
        ctx.arc(x, y, Math.max(asteroid.radius * scale, 0.5), 0, Math.PI * 2);
        ctx.fillStyle = asteroid.color;
        ctx.fill();
      });

      angle += 0.01;
      requestAnimationFrame(drawSolarSystem);
    }

    window.addEventListener('resize', resizeCanvas);
    drawSolarSystem();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.cancelAnimationFrame(drawSolarSystem);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -1,
        }}
      />
      
      {/* Simple loading overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center">
              {/* Simple spinner */}
              <motion.div
                className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full mx-auto mb-4"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <p className="text-white/60 text-sm">Loading...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default BG;
