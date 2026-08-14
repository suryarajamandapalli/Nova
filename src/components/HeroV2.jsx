import React, { useEffect, useRef, useState } from 'react';
import './HeroV2.css';

export default function HeroV2() {
  const canvasRef = useRef(null);
  const [activeTelemetry, setActiveTelemetry] = useState(0);

  // Health signals telemetry rotation
  const signals = [
    { label: "Heart Rate", value: "72 BPM", status: "Optimal Rhythm", icon: "❤️", color: "#ED1B24" },
    { label: "Sleep Recovery", value: "94%", status: "8h 12m Deep Rest", icon: "🌙", color: "#385399" },
    { label: "Daily Activity", value: "11,420 Steps", status: "Active Zone", icon: "⚡", color: "#3b82f6" },
    { label: "Metabolic Baseline", value: "Optimal", status: "3 Lab Reports Synced", icon: "🧬", color: "#23408E" },
    { label: "Stress / HRV", value: "18 ms", status: "Calm Autonomic State", icon: "🧠", color: "#06b6d4" },
    { label: "Digital Wellness", value: "Good", status: "10:30 PM Screen Sunset", icon: "📱", color: "#10b981" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTelemetry((prev) => (prev + 1) % signals.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // HTML5 Particle Canvas forming Digital Health Twin Silhouette
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes definition
    const particleCount = 120;
    const particles = [];
    const centerX = width / 2;
    const centerY = height / 2;

    // Define target nodes forming a sleek human silhouette
    const silhouetteTargets = [
      // Head & Brain
      { x: 0, y: -140 }, { x: -15, y: -125 }, { x: 15, y: -125 }, { x: -22, y: -105 }, { x: 22, y: -105 }, { x: 0, y: -90 },
      // Neck
      { x: -10, y: -75 }, { x: 10, y: -75 },
      // Shoulders & Chest / Heart Core
      { x: -55, y: -50 }, { x: 55, y: -50 }, { x: -30, y: -40 }, { x: 30, y: -40 }, { x: 0, y: -35 }, { x: -12, y: -25 }, { x: 12, y: -25 },
      // Torso & Core
      { x: -35, y: 0 }, { x: 35, y: 0 }, { x: -20, y: 15 }, { x: 20, y: 15 }, { x: 0, y: 30 }, { x: -25, y: 45 }, { x: 25, y: 45 },
      // Hips & Pelvis
      { x: -40, y: 65 }, { x: 40, y: 65 }, { x: 0, y: 75 },
      // Arms & Hands
      { x: -75, y: -20 }, { x: 75, y: -20 }, { x: -90, y: 15 }, { x: 90, y: 15 }, { x: -100, y: 55 }, { x: 100, y: 55 },
      // Legs
      { x: -30, y: 100 }, { x: 30, y: 100 }, { x: -35, y: 140 }, { x: 35, y: 140 }, { x: -30, y: 180 }, { x: 30, y: 180 }
    ];

    for (let i = 0; i < particleCount; i++) {
      const target = silhouetteTargets[i % silhouetteTargets.length];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        targetX: target.x,
        targetY: target.y,
        radius: Math.random() * 2 + 1.2,
        color: i % 4 === 0 ? '#ED1B24' : i % 3 === 0 ? '#385399' : '#23408E',
        alpha: Math.random() * 0.7 + 0.3,
        speed: Math.random() * 0.03 + 0.015,
        angle: Math.random() * Math.PI * 2
      });
    }

    let time = 0;
    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2 + 10;

      // Draw subtle energy glow behind silhouette
      const gradient = ctx.createRadialGradient(cx, cy, 20, cx, cy, 180);
      gradient.addColorStop(0, 'rgba(59, 130, 246, 0.15)');
      gradient.addColorStop(0.5, 'rgba(35, 64, 142, 0.06)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Draw connection lines between nearby silhouette points
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 42) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(35, 64, 142, ${0.25 * (1 - dist / 42)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Update and draw particles converging to silhouette
      particles.forEach((p, idx) => {
        // Target with breathing floating motion
        const floatOffset = Math.sin(time + idx) * 4;
        const tx = cx + p.targetX;
        const ty = cy + p.targetY + floatOffset;

        p.x += (tx - p.x) * p.speed;
        p.y += (ty - p.y) * p.speed;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha + Math.sin(time * 2 + idx) * 0.2;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Draw central pulsating Heart Core
      ctx.beginPath();
      ctx.arc(cx - 5, cy - 35, 6 + Math.sin(time * 3) * 1.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ED1B24';
      ctx.shadowColor = '#ED1B24';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <header id="hero" className="hero-v2-container">
      <div className="container hero-v2-grid">
        
        {/* Left Column: Vision & Action */}
        <div className="hero-v2-text">
          <div className="hero-eyebrow-pill">
            <span className="pill-dot-pulse"></span>
            <span>NOVA HEALTH INTELLIGENCE PLATFORM</span>
          </div>

          <h1 className="hero-v2-headline">
            Your Body Has Been Speaking.
            <span className="headline-gradient-highlight">
              NOVA Helps You Finally Understand It.
            </span>
          </h1>

          <p className="hero-v2-subtitle">
            Healthcare shouldn't begin after illness. NOVA continuously connects laboratory reports, wearable devices, lifestyle habits and health history to build a living <strong>Digital Health Twin</strong> that helps people understand their health before problems become critical.
          </p>

          <div className="hero-v2-actions">
            <a href="#/dashboard" className="btn btn-primary hero-btn-main">
              Start Your Health Journey
              <span className="btn-icon-arrow">→</span>
            </a>
            <a href="#digital-twin" className="btn btn-secondary hero-btn-sub">
              Explore Technology
              <span className="btn-icon-arrow">↓</span>
            </a>
          </div>

          {/* Small Trust Indicators */}
          <div className="hero-trust-strip">
            <div className="trust-item">
              <span className="trust-check">✓</span>
              <span>Explainable AI</span>
            </div>
            <div className="trust-item">
              <span className="trust-check">✓</span>
              <span>Privacy First</span>
            </div>
            <div className="trust-item">
              <span className="trust-check">✓</span>
              <span>Wearable Connected</span>
            </div>
            <div className="trust-item">
              <span className="trust-check">✓</span>
              <span>Human Clinical Oversight</span>
            </div>
          </div>
        </div>

        {/* Right Column: Digital Health Twin Particle Silhouette & Telemetry */}
        <div className="hero-v2-twin-stage">
          
          <div className="twin-stage-backdrop">
            {/* Ambient Radial Waves */}
            <div className="twin-ambient-ring ring-1"></div>
            <div className="twin-ambient-ring ring-2"></div>
            <div className="twin-ambient-ring ring-3"></div>

            {/* Particle Canvas with Human Silhouette */}
            <canvas ref={canvasRef} className="twin-particle-canvas"></canvas>

            {/* Twin Core Badge */}
            <div className="twin-center-badge">
              <span className="badge-pulse-dot"></span>
              <span>Digital Health Twin Active</span>
            </div>

            {/* Orbiting Live Biometric Signal Cards */}
            <div className="orbiting-signal-card card-top-left">
              <div className="signal-icon-box">{signals[0].icon}</div>
              <div className="signal-data">
                <span className="signal-title">{signals[0].label}</span>
                <span className="signal-val" style={{ color: signals[0].color }}>{signals[0].value}</span>
                <span className="signal-sub">{signals[0].status}</span>
              </div>
            </div>

            <div className="orbiting-signal-card card-top-right">
              <div className="signal-icon-box">{signals[1].icon}</div>
              <div className="signal-data">
                <span className="signal-title">{signals[1].label}</span>
                <span className="signal-val" style={{ color: signals[1].color }}>{signals[1].value}</span>
                <span className="signal-sub">{signals[1].status}</span>
              </div>
            </div>

            <div className="orbiting-signal-card card-bottom-left">
              <div className="signal-icon-box">{signals[2].icon}</div>
              <div className="signal-data">
                <span className="signal-title">{signals[2].label}</span>
                <span className="signal-val" style={{ color: signals[2].color }}>{signals[2].value}</span>
                <span className="signal-sub">{signals[2].status}</span>
              </div>
            </div>

            <div className="orbiting-signal-card card-bottom-right">
              <div className="signal-icon-box">{signals[3].icon}</div>
              <div className="signal-data">
                <span className="signal-title">{signals[3].label}</span>
                <span className="signal-val" style={{ color: signals[3].color }}>{signals[3].value}</span>
                <span className="signal-sub">{signals[3].status}</span>
              </div>
            </div>

            {/* Continuous Convergence Stream Badges */}
            <div className="stream-ticker-bar">
              <span className="ticker-label">Incoming Signals:</span>
              <span className="ticker-tag">Lab PDFs</span>
              <span className="ticker-tag">Apple Health</span>
              <span className="ticker-tag">Google Fit</span>
              <span className="ticker-tag">Circadian Rhythms</span>
            </div>

          </div>

        </div>

      </div>
    </header>
  );
}
