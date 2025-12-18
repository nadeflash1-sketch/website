'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  initialX?: number;
  initialY?: number;
  initialVx?: number;
  initialVy?: number;
}

export default function ParticleBrain({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const particlesRef = useRef<Particle[]>([]);
  const scrollProgressRef = useRef(0);
  const scrollVelocityRef = useRef(0);
  const lastScrollRef = useRef(0);
  const scrollBurstStartTimeRef = useRef(0);
  const scrollBurstTargetRef = useRef(0);
  const scrollBurstCurrentRef = useRef(0);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const isLoadedRef = useRef(false);

  // Update scroll progress ref without re-running effect
  useEffect(() => {
    const newScroll = scrollProgress;
    scrollVelocityRef.current = newScroll - lastScrollRef.current;
    lastScrollRef.current = newScroll;
    scrollProgressRef.current = newScroll;
  }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Calculate pixels per cm for 14 inch screen
    // For a 14" screen at 1920x1080: width ≈ 31 cm, so ~62 pixels/cm
    // Using a more general calculation based on screen dimensions
    const calculatePixelsPerCm = () => {
      const screenWidth = window.screen.width;
      const screenHeight = window.screen.height;
      const diagonalInches = Math.sqrt(screenWidth ** 2 + screenHeight ** 2) / (window.devicePixelRatio || 1);
      // Estimate screen width in cm (assuming 16:9 aspect ratio for 14" screen)
      // For 14" diagonal: width ≈ 12.2", height ≈ 6.9" = 31cm x 17.5cm
      const screenWidthCm = (diagonalInches / Math.sqrt(16 ** 2 + 9 ** 2)) * 16 * 2.54;
      const pixelsPerCm = screenWidth / screenWidthCm;
      return pixelsPerCm || 62; // Fallback to ~62 pixels/cm for 14" 1920x1080
    };

    const pixelsPerCm = calculatePixelsPerCm();
    // Slower speed for brownian/dust particle motion: 0.15 cm per second (was 0.25)
    const targetSpeedPixelsPerSecond = 0.15 * pixelsPerCm;
    // Convert to pixels per frame at 60fps
    const targetSpeedPixelsPerFrame = targetSpeedPixelsPerSecond / 60;

    // Mark as loaded after initialization
    const checkLoaded = () => {
      if (document.readyState === 'complete') {
        isLoadedRef.current = true;
      } else {
        window.addEventListener('load', () => {
          isLoadedRef.current = true;
        });
      }
    };
    checkLoaded();

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;

      // Initialize particles randomly distributed (reduced by ~50%)
      const particleCount = 75;
      const newParticles: Particle[] = [];

      for (let i = 0; i < particleCount; i++) {
        // Random initial position
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;

        // Random direction (angle)
        const angle = Math.random() * Math.PI * 2;
        // Random speed at target speed (0.25 cm/sec)
        const speed = targetSpeedPixelsPerFrame * (0.8 + Math.random() * 0.4); // ±20% variation

        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;

        newParticles.push({
          x,
          y,
          vx,
          vy,
          radius: (1.2 + Math.random() * 0.6) * 1.3,
          initialX: x,
          initialY: y,
          initialVx: vx,
          initialVy: vy,
        });
      }

      particlesRef.current = newParticles;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse/touch tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      // Add random motion to all particles when mouse leaves
      particlesRef.current.forEach((p) => {
        const randomAngle = Math.random() * Math.PI * 2;
        const randomSpeed = targetSpeedPixelsPerFrame * (1.5 + Math.random() * 1.5); // Increased random speed
        p.vx += Math.cos(randomAngle) * randomSpeed * 0.5;
        p.vy += Math.sin(randomAngle) * randomSpeed * 0.5;
      });
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      if (touch) {
        mouseRef.current = {
          x: touch.clientX - rect.left,
          y: touch.clientY - rect.top,
          active: true,
        };
      }
    };

    const handleTouchEnd = () => {
      mouseRef.current.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      const particles = particlesRef.current;
      const clickRadius = 20; // Radius to detect click on particle

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - clickX;
        const dy = p.y - clickY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < clickRadius) {
          // Remove clicked particle
          particles.splice(i, 1);

          // Create 3 new particles moving away from click point
          for (let j = 0; j < 3; j++) {
            const angle = (Math.PI * 2 / 3) * j + Math.random() * 0.5; // Spread out with some randomness
            const speed = targetSpeedPixelsPerFrame * (2 + Math.random() * 2); // Fast movement away
            const newParticle: Particle = {
              x: clickX,
              y: clickY,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              radius: (1.2 + Math.random() * 0.6) * 1.3,
            };
            particles.push(newParticle);
          }
          break;
        }
      }
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd);

    const maxDistance = 100;
    const repelRadius = 120;
    const repelStrength = 0.3;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const deltaTime = Math.min((currentTime - lastTime) / 16.67, 2);
      lastTime = currentTime;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const scrollFactor = scrollProgressRef.current;

      // Smooth scroll explosion - eased, ~2 seconds, gradual velocity
      if (scrollFactor > scrollBurstTargetRef.current) {
        scrollBurstTargetRef.current = scrollFactor;
        scrollBurstStartTimeRef.current = currentTime;
      } else if (scrollFactor < scrollBurstTargetRef.current) {
        scrollBurstTargetRef.current = scrollFactor;
        scrollBurstStartTimeRef.current = currentTime;
      }

      // EaseOut interpolation for smooth dragged explosion
      const burstDuration = 2000; // 2 seconds
      const elapsed = currentTime - scrollBurstStartTimeRef.current;
      const progress = Math.min(elapsed / burstDuration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3); // EaseOut cubic
      scrollBurstCurrentRef.current = scrollBurstTargetRef.current * easedProgress;

      // Restore initial pattern when scrolling to top (anytime scroll is near top)
      if (scrollFactor < 0.1) {
        particles.forEach((p) => {
          if (p.initialX !== undefined && p.initialY !== undefined && p.initialVx !== undefined && p.initialVy !== undefined) {
            // Smoothly return to initial position and velocity
            const returnSpeed = 0.1;
            p.x += (p.initialX - p.x) * returnSpeed;
            p.y += (p.initialY - p.y) * returnSpeed;
            p.vx += (p.initialVx - p.vx) * returnSpeed;
            p.vy += (p.initialVy - p.vy) * returnSpeed;
          }
        });
      }

      // Update particle positions
      particles.forEach((p) => {
        const scrollIntensity = scrollBurstCurrentRef.current;

        // On scrolling down (when scroll factor is significant), particles fall down from screen to bottom slowly
        if (scrollIntensity > 0.15 && scrollFactor > 0.1) {
          // If particle is near top, start falling from top
          if (p.y < canvas.height * 0.3) {
            // Particles near top get pushed down
            p.vy += scrollIntensity * 0.4 * targetSpeedPixelsPerFrame * deltaTime * 0.02;
          }

          // All particles are pulled toward bottom area
          const targetBottomY = canvas.height * (0.75 + Math.random() * 0.2); // Target bottom area
          const fallForce = (targetBottomY - p.y) * scrollIntensity * 0.0008; // Gentle pull toward bottom
          p.vy += fallForce * deltaTime; // Smooth acceleration toward bottom

          // When particles reach bottom area, slow down and spread horizontally
          if (p.y > canvas.height * 0.7) {
            p.vy *= 0.98; // Gradually slow down
            // Horizontal spread to form bottom part
            const centerX = canvas.width / 2;
            const spreadForce = (centerX - p.x) * 0.0001 * scrollIntensity;
            p.vx += spreadForce * deltaTime;
            // Small random horizontal motion
            p.vx += (Math.random() - 0.5) * targetSpeedPixelsPerFrame * 0.03;
          }
        }

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const distFromCenterX = p.x - centerX;
        const distFromCenterY = p.y - centerY;

        const scrollVelX = distFromCenterX * scrollVelocityRef.current * 0.15;
        const scrollVelY = distFromCenterY * scrollVelocityRef.current * 0.1;

        // Cursor/touch interaction - smooth repel within radius
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distToMouse = Math.sqrt(dx * dx + dy * dy);

          if (distToMouse < repelRadius && distToMouse > 0) {
            const normalizedDist = distToMouse / repelRadius;
            const decayFactor = Math.pow(1 - normalizedDist, 2);
            const smoothForce = decayFactor * repelStrength;
            p.vx += (dx / distToMouse) * smoothForce * deltaTime;
            p.vy += (dy / distToMouse) * smoothForce * deltaTime;
          }
        }

        // Apply scroll effects to velocity
        p.vx += scrollVelX * deltaTime * 0.1;
        p.vy += scrollVelY * deltaTime * 0.1;

        // Apply velocity (random movement at 0.25 cm/sec)
        p.x += p.vx * deltaTime;
        p.y += p.vy * deltaTime;

        // Wrap around edges
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Increased graceful brownian/dust particle motion after loading
        const currentSpeed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        const targetSpeed = targetSpeedPixelsPerFrame * (0.8 + Math.random() * 0.7);

        // Increased brownian motion: more frequent random direction changes (3% chance per frame)
        if (isLoadedRef.current && Math.random() < 0.03) {
          const newAngle = Math.random() * Math.PI * 2;
          p.vx = Math.cos(newAngle) * targetSpeed;
          p.vy = Math.sin(newAngle) * targetSpeed;
        } else {
          // Increased random velocity component for brownian motion (only after loading)
          if (isLoadedRef.current && Math.random() < 0.2) {
            // Increased random motion like dust particles
            p.vx += (Math.random() - 0.5) * targetSpeedPixelsPerFrame * 0.25;
            p.vy += (Math.random() - 0.5) * targetSpeedPixelsPerFrame * 0.25;
          }

          // Maintain target speed (gentle speed correction)
          if (currentSpeed > 0) {
            const speedRatio = targetSpeed / currentSpeed;
            // Gentle correction to avoid sudden changes
            p.vx += (p.vx * speedRatio - p.vx) * 0.1;
            p.vy += (p.vy * speedRatio - p.vy) * 0.1;
          }
        }
      });

      // Draw connections - 30% more prominent
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const midX = (particles[i].x + particles[j].x) / 2;
            const midY = (particles[i].y + particles[j].y) / 2;
            const distToMouse = mouse.active
              ? Math.sqrt(Math.pow(midX - mouse.x, 2) + Math.pow(midY - mouse.y, 2))
              : Infinity;
            // 30% increase: 0.08 * 1.3 = 0.104, 0.25 * 1.3 = 0.325
            const brightness = distToMouse < 80 ? 0.325 : 0.104;

            ctx.strokeStyle = `rgba(255, 255, 255, ${brightness})`;
            // 30% increase: 0.3 * 1.3 = 0.39
            ctx.lineWidth = 0.39;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.5);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.2)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('click', handleClick);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto z-[1]"
    />
  );
}
