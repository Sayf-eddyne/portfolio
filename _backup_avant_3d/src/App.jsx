import React, { useEffect, useState, useRef, useCallback } from 'react';
import './index.css';
import heroImage from './assets/hero.png';

// ── 3D Tilt effect hook for cards ──
const use3DTilt = (intensity = 15) => {
  const ref = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * intensity;
    const rotateX = (0.5 - y) * intensity;
    el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
  }, [intensity]);

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  }, []);

  return { ref, onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave };
};

// ── Floating Particles Canvas Component ──
const ParticlesCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create particles
    const count = Math.min(60, Math.floor(window.innerWidth / 25));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(234, 242, 72, ${p.opacity})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(234, 242, 72, ${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-particles-canvas" />;
};

// ── 3D Project Card Wrapper ──
const ProjectCard3D = ({ children }) => {
  const tilt = use3DTilt(12);
  return (
    <div className="project-card project-card-3d" ref={tilt.ref} onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}>
      {children}
    </div>
  );
};

// SVGs définis sous forme de composants réutilisables pour une fidélité parfaite
const IconStar = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L15.09 9.26L22 12L15.09 14.74L12 22L8.91 14.74L2 12L8.91 9.26L12 2Z" />
  </svg>
);

const IconChevronDown = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z" />
  </svg>
);

const IconExternalLink = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" />
  </svg>
);

const IconAndroid = () => (
  <svg viewBox="0 0 24 24">
    <path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v7c0 .83.67 1.5 1.5 1.5S5 17.33 5 16.5v-7C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-7c0-.83-.67-1.5-1.5-1.5zm-5.8-5.7l1.2-1.2c.3-.3.3-.8 0-1.1-.3-.3-.8-.3-1.1 0L14 1.3C13.4 1.1 12.7 1 12 1s-1.4.1-2 .3l-1.2-1.2c-.3-.3-.8-.3-1.1 0-.3.3-.3.8 0 1.1l1.2 1.2C7.3 3.3 6.3 4.9 6 6.8h12c-.3-1.9-1.3-3.5-2.8-4.5zM9 4.8c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm6 0c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z" />
  </svg>
);

const IconReact = () => (
  <svg viewBox="0 0 24 24">
    <path d="M22 12c0-1.66-1.94-3.33-4.67-4.48 1-.84 1.74-1.63 2-2.31.51-1.37.19-2.42-.8-2.8a2.53 2.53 0 0 0-1.48-.1 7.23 7.23 0 0 0-2.85 1.48c-1.8-1.07-3.8-1.69-5.91-1.69a13.3 13.3 0 0 0-5.86 1.25c-1-1.07-2.18-1.85-3.23-2.15C3 1 .91 1.39.4 2.8c-.37.99-.08 2.08.77 3 1.05.9 2.37 1.62 3.66 2.05A16.2 16.2 0 0 0 2 12c0 1.72.93 3.44 2.65 4.62-1 .85-1.74 1.63-2 2.32-.51 1.36-.19 2.41.8 2.79a2.57 2.57 0 0 0 1.48.1c1.23-.2 2.33-.76 3.24-1.64 1.78.96 3.75 1.51 5.83 1.51 2.07 0 4.05-.55 5.83-1.51.91.88 2.01 1.44 3.24 1.64a2.53 2.53 0 0 0 1.48-.1c1-.38 1.31-1.43.8-2.79-.26-.69-1-1.47-2-2.32 2.73-1.15 4.67-2.82 4.67-4.48zm-10 2.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
  </svg>
);

const IconFlutter = () => (
  <svg viewBox="0 0 24 24">
    <path d="M14.3 0.3L2.3 12.3L6.3 16.3L22.3 0.3H14.3ZM22.3 8.3L12.3 18.3L16.3 22.3L22.3 16.3V8.3Z" />
  </svg>
);

const IconKotlin = () => (
  <svg viewBox="0 0 24 24">
    <path d="M24 24H0V0h24L12 12z" />
  </svg>
);

const IconJava = () => (
  <svg viewBox="0 0 24 24">
    <path d="M2 19.3c.7.2 1.4.3 2.1.3 2.3 0 4-1.3 5.4-2.8.5-.5 1-1.1 1.4-1.7 1.8-2.5 3.3-5 6.1-6.4 1.4-.7 3.1-1.1 4.7-.6-1 .2-1.9.7-2.7 1.4-2.2 1.9-3.3 4.6-4.9 7-1.1 1.7-2.5 3.3-4.3 4.2-1.9.9-4.2.9-6.1.1-1.2-.5-2.2-1.5-2.8-2.5 0-.1 0-.1.1 0zm19.6-9.1c.3.5.3 1.1-.1 1.5-.7.8-1.9 1-2.9.7-1-.3-1.6-1.1-1.8-2.1-.2-1 .3-1.9 1.1-2.4 1-.6 2.4-.4 3.1.5.3.4.4 1.1.6 1.8zm-9.3 1c.2 1 .3 2-.1 3-.7 1.8-2.4 2.8-4.2 3-1.9.2-3.8-.6-4.8-2.2-.9-1.4-.9-3.2-.1-4.7.7-1.4 2.1-2.3 3.6-2.6 1.8-.3 3.7.3 4.7 1.8.6.7.8 1.4.9 2.7z" />
  </svg>
);

const IconDatabase = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 2C6.48 2 2 4.02 2 6.5v11c0 2.48 4.48 4.5 10 4.5s10-2.02 10-4.5v-11C22 4.02 17.52 2 12 2zm0 3c3.87 0 7 1.12 7 2.5S15.87 10 12 10 5 8.88 5 7.5 8.13 5 12 5zm0 14c-3.87 0-7-1.12-7-2.5V14c1.52 1.07 4.13 1.5 7 1.5s5.48-.43 7-1.5v2.5c0 1.38-3.13 2.5-7 2.5zm0-4.5c-3.87 0-7-1.12-7-2.5V9.5c1.52 1.07 4.13 1.5 7 1.5s5.48-.43 7-1.5v2.5c0 1.38-3.13 2.5-7 2.5z" />
  </svg>
);

const IconAPI = () => (
  <svg viewBox="0 0 24 24">
    <path d="M20 13c.55 0 1-.45 1-1V8c0-1.1-.9-2-2-2h-3c0-2.21-1.79-4-4-4S8 3.79 8 6H5c-1.1 0-2 .9-2 2v4c0 .55.45 1 1 1s1-.45 1-1V8c0-.55.45-1 1-1h12c.55 0 1 .45 1 1v4c0 .55.45 1 1 1zm-8 7c-2.21 0-4-1.79-4-4h-2c0 3.31 2.69 6 6 6s6-2.69 6-6h-2c0 2.21-1.79 4-4 4zm4-7H8c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-4c0-1.1-.9-2-2-2zm-1 6H9v-4h6v4z" />
  </svg>
);

const IconFirebase = () => (
  <svg viewBox="0 0 24 24">
    <path d="M16 2.012a.5.5 0 0 0-.882-.294l-3.322 4.148-2.23-2.8a.5.5 0 0 0-.853.076L4.088 13.62l-.007.006-2.259 1.43a.5.5 0 0 0-.083.805l6.505 6.505c.5.5 1.314.5 1.814 0l10.998-11a.5.5 0 0 0-.256-.81L16 2.012z" />
  </svg>
);

const IconGit = () => (
  <svg viewBox="0 0 24 24">
    <path d="M2.6 10.5l8.9-8.9c.8-.8 2.1-.8 2.9 0l8.9 8.9c.8.8.8 2.1 0 2.9l-8.9 8.9c-.8.8-2.1.8-2.9 0l-8.9-8.9c-.8-.8-.8-2.1 0-2.9zm10.9 4.3v-2.1c.9-.1 1.7-.5 2.3-1.1.9-.9.9-2.3 0-3.2l-1-1v2.1c-.9.1-1.7.5-2.3 1.1-.9.9-.9 2.3 0 3.2l1 1zm-1.5-6.5c.6.6 1.5.6 2.1 0 .6-.6.6-1.5 0-2.1s-1.5-.6-2.1 0c-.6.6-.6 1.5 0 2.1z" />
  </svg>
);

const IconArchitecture = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 2L2 7v10l10 5l10-5V7L12 2zm0 2.8L19.4 8L12 11.2L4.6 8L12 4.8zM4 9.6l7 3.1v6.5l-7-3.5V9.6zm9 9.6v-6.5l7-3.1v6.5l-7 3.5z" />
  </svg>
);

const IconDesign = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.85 0 3.58-.5 5.09-1.37.4-.23.51-.74.22-1.12-.29-.38-.81-.46-1.22-.22C14.97 19.83 13.54 20 12 20c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8c0 .55.45 1 1 1s1-.45 1-1c0-5.52-4.48-10-10-10zm-3 7c.83 0 1.5-.67 1.5-1.5S9.83 6 9 6s-1.5.67-1.5 1.5S8.17 9 9 9zm6 0c.83 0 1.5-.67 1.5-1.5S15.83 6 15 6s-1.5.67-1.5 1.5S14.17 9 15 9zm-7 5c.83 0 1.5-.67 1.5-1.5S8.83 11 8 11s-1.5.67-1.5 1.5S7.17 14 8 14z" />
  </svg>
);

const IconState = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
  </svg>
);

const IconGitHub = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const IconLinkedIn = () => (
  <svg viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const IconPlayStore = () => (
  <svg viewBox="0 0 24 24">
    <path d="M3 5.277c0-.285.074-.537.2-.756L12.593 14 3.2 23.479a2.383 2.383 0 0 1-.2-.756V5.277zm10.744 9.876L4.82 24H18.5a2.5 2.5 0 0 0 2.336-1.603l-7.092-7.244zm7.092-12.756A2.5 2.5 0 0 0 18.5 0H4.82l8.924 8.847 7.092-7.244zM13.784 12.87l7.558-1.503a2.3 2.3 0 0 0 0-2.734l-7.558-1.503L22.617 12l-8.833.87z" />
  </svg>
);

const IconStackOverflow = () => (
  <svg viewBox="0 0 24 24">
    <path d="M18.986 21.865v-6.404h2.21v8.614H2.225v-8.614h2.21v6.404h14.551zm-11.75-3.414l9.014 1.879.432-2.148-9.014-1.879-.432 2.148zm1.096-4.57l8.22 4.148.977-1.96-8.22-4.148-.977 1.96zm2.257-4.116l6.818 6.136 1.48-1.63-6.818-6.136-1.48 1.63zm3.766-3.364l4.909 7.795 1.869-1.182-4.909-7.795-1.869 1.182zm4.512-2.399l-2.121.657 2.656 8.586 2.121-.657-2.656-8.586z" />
  </svg>
);

const IconYouTube = () => (
  <svg viewBox="0 0 24 24">
    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.524 3.545 12 3.545 12 3.545s-7.525 0-9.387.51A3.004 3.004 0 0 0 .502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.004 3.004 0 0 0 2.11 2.108c1.862.51 9.387.51 9.387.51s7.525 0 9.387-.51a3.003 3.003 0 0 0 2.11-2.108C24 15.93 24 12 24 12s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const IconTwitter = () => (
  <svg viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const IconEmail = () => (
  <svg viewBox="0 0 24 24">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

const IconWhatsApp = () => (
  <svg viewBox="0 0 24 24">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.338 5.395 0 11.95 0a11.821 11.821 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L0 24zm6.59-20.35a9.825 9.825 0 0 0-2.893 6.994c-.003 2.006.516 3.963 1.51 5.66l.361.61-.998 3.648 3.74-.982.36.213a9.873 9.873 0 0 0 5.033 1.378h.005c5.451 0 9.885-4.437 9.888-9.886a9.822 9.822 0 0 0-2.898-6.988 9.825 9.825 0 0 0-6.992-2.893c-5.452 0-9.887 4.434-9.887 9.884zm10.882 7.788c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
  </svg>
);

const CustomCursor = () => {
  const dotRef = React.useRef(null);
  const circleRef = React.useRef(null);

  useEffect(() => {
    // Ne s'active que sur les appareils avec pointeur fin (souris)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let circleX = mouseX;
    let circleY = mouseY;
    let rafId = null;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate3d(-50%, -50%, 0)`;
      }
    };

    const onMouseOver = (e) => {
      const target = e.target.closest('a, button, input, textarea, select, .interactive');
      if (target && circleRef.current) {
        circleRef.current.classList.add('hovered');
      }
    };

    const onMouseOut = (e) => {
      const target = e.target.closest('a, button, input, textarea, select, .interactive');
      if (target && circleRef.current) {
        circleRef.current.classList.remove('hovered');
      }
    };

    const tick = () => {
      circleX += (mouseX - circleX) * 0.15;
      circleY += (mouseY - circleY) * 0.15;
      if (circleRef.current) {
        circleRef.current.style.transform = `translate3d(${circleX}px, ${circleY}px, 0) translate3d(-50%, -50%, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="custom-cursor">
      <div className="cursor-circle" ref={circleRef}></div>
      <div className="cursor-dot" ref={dotRef}></div>
    </div>
  );
};
function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop]   = useState(false);
  const [scrollY, setScrollY]   = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setScrolled(currentScrollY > 100);   // navbar opaque après 100 px
      setShowTop(currentScrollY > 400);    // bouton retour visible après 400 px
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer pour les autres sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.fade-in-element').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // ── Compteur animé (Intersection Observer) ──
  useEffect(() => {
    const animateCount = (el, target, duration = 1800) => {
      const start = performance.now();
      const easeOut = (t) => 1 - Math.pow(1 - t, 4); // easeOutQuart

      const tick = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.round(easeOut(progress) * target);
        el.textContent = value;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const countEl = entry.target;
            const target = parseInt(countEl.dataset.target, 10);
            animateCount(countEl, target);
            counterObserver.unobserve(countEl);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('.stats-count').forEach((el) => {
      counterObserver.observe(el);
    });

    return () => counterObserver.disconnect();
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* ── BARRE DE NAVIGATION FIXE ── */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <a href="#hero" className="header__logo" onClick={(e) => scrollToSection(e, 'hero')}>
          S.E.B
        </a>
        <nav>
          <ul className="nav-links">
            <li>
              <a href="#about" onClick={(e) => scrollToSection(e, 'about')}>
                About
              </a>
            </li>
            <li>
              <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')}>
                Projects
              </a>
            </li>
            <li>
              <a href="#footer" onClick={(e) => scrollToSection(e, 'footer')}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
        <button className="burger" aria-label="Menu" onClick={(e) => scrollToSection(e, 'about')}>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* ── HERO SECTION EN PLEIN ÉCRAN (100vh) ── */}
      <section className="hero" id="hero">
        {/* Image de fond avec Overlay sombre */}
        <div className="hero-media-container">
          <img 
            src={heroImage} 
            alt="Hero background" 
            className="hero-video" 
          />
          <div className="hero-overlay-dark"></div>
        </div>

        {/* Floating Particles 3D Effect */}
        <ParticlesCanvas />

        {/* 3D Depth Glow Orbs */}
        <div className="hero-glow-orb hero-glow-orb--1" aria-hidden="true"></div>
        <div className="hero-glow-orb hero-glow-orb--2" aria-hidden="true"></div>
        <div className="hero-glow-orb hero-glow-orb--3" aria-hidden="true"></div>

        {/* Flottant : Réseaux Sociaux (Côté droit) */}
        <div className="hero-socials-floating hero-entrance-anim delay-2">
          <a href="https://linkedin.com/in/saif-eddine-bouallegui-317689825b" target="_blank" rel="noreferrer" className="hero-social-link brand-linkedin" title="LinkedIn">
            <IconLinkedIn />
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hero-social-link brand-github" title="GitHub">
            <IconGitHub />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hero-social-link brand-twitter" title="Twitter / X">
            <IconTwitter />
          </a>
          <div className="floating-decor-line"></div>
        </div>

        {/* Titre central & CTA avec Parallax */}
        <div 
          className="hero-content-new"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        >
          <h1 className="hero-title-new hero-entrance-anim">
            <span className="hero-name-first">Saif Eddine</span>
            <span className="hero-name-last">Bouallegui</span>
          </h1>
          <h2 className="hero-subtitle hero-entrance-anim delay-1">
            Étudiant en Ingénierie du Développement Mobile
          </h2>
          <div className="hero-cta-container hero-entrance-anim delay-2">
            <a href="#projects" className="hero-cta-btn" onClick={(e) => scrollToSection(e, 'projects')}>
              Voir mes projets
            </a>
          </div>
        </div>
      </section>

      {/* ── SECTION PROJECTS (MES PROJETS / SELECTED WORK) sous le Hero ── */}
      <section className="projects-section" id="projects">
        <h2 className="section-huge-title">Projects</h2>
        <div className="business-intro fade-in-element">
          <div className="halftone-dots"></div>
          <p className="business-quote">
            Découvrez une sélection de <em>mes réalisations</em> récentes et de mes <em>travaux d'ingénierie</em>.
          </p>
        </div>

        {/* Grille de 6 projets interactifs (3 colonnes desktop / 1 colonne mobile) */}
        <div className="projects-grid fade-in-element">
          {/* Projet 1 */}
          <ProjectCard3D>
            <div className="project-img-container">
              <div className="project-placeholder-art proj-art-1">
                <span>Supply Chain</span>
              </div>
            </div>
            <div className="project-hover-overlay">
              <h3 className="project-info-title">Chaîne d'approvisionnement (Blockchain)</h3>
              <div className="project-badges">
                <span className="project-badge">React</span>
                <span className="project-badge">Solidity</span>
                <span className="project-badge">Web3</span>
                <span className="project-badge">Node.js</span>
              </div>
              <div className="project-links">
                <a href="https://github.com" className="project-link-btn" target="_blank" rel="noreferrer">
                  <IconGitHub /> Code
                </a>
                <a href="#" className="project-link-btn">
                  <IconExternalLink /> Démo Live
                </a>
              </div>
            </div>
          </ProjectCard3D>

          {/* Projet 2 */}
          <ProjectCard3D>
            <div className="project-img-container">
              <div className="project-placeholder-art proj-art-2">
                <span>Fournisseur d'œufs</span>
              </div>
            </div>
            <div className="project-hover-overlay">
              <h3 className="project-info-title">Gestion Fournisseur d'œufs</h3>
              <div className="project-badges">
                <span className="project-badge">Kotlin</span>
                <span className="project-badge">Android</span>
                <span className="project-badge">SQLite</span>
                <span className="project-badge">Coroutines</span>
              </div>
              <div className="project-links">
                <a href="https://github.com" className="project-link-btn" target="_blank" rel="noreferrer">
                  <IconGitHub /> Code
                </a>
                <a href="#" className="project-link-btn">
                  <IconExternalLink /> Démo
                </a>
              </div>
            </div>
          </ProjectCard3D>

          {/* Projet 3 */}
          <ProjectCard3D>
            <div className="project-img-container">
              <div className="project-placeholder-art proj-art-3">
                <span>Carnet de voyage</span>
              </div>
            </div>
            <div className="project-hover-overlay">
              <h3 className="project-info-title">Carnet de voyage (Java)</h3>
              <div className="project-badges">
                <span className="project-badge">Java</span>
                <span className="project-badge">Android</span>
                <span className="project-badge">Maps API</span>
                <span className="project-badge">SQLite</span>
              </div>
              <div className="project-links">
                <a href="https://github.com" className="project-link-btn" target="_blank" rel="noreferrer">
                  <IconGitHub /> Code
                </a>
                <a href="#" className="project-link-btn">
                  <IconExternalLink /> App Store
                </a>
              </div>
            </div>
          </ProjectCard3D>

          {/* Projet 4 */}
          <ProjectCard3D>
            <div className="project-img-container">
              <div className="project-placeholder-art proj-art-4">
                <span>Freelance Tunisien</span>
              </div>
            </div>
            <div className="project-hover-overlay">
              <h3 className="project-info-title">App Freelance Tunisien</h3>
              <div className="project-badges">
                <span className="project-badge">Flutter</span>
                <span className="project-badge">Dart</span>
                <span className="project-badge">Firebase</span>
                <span className="project-badge">REST API</span>
              </div>
              <div className="project-links">
                <a href="https://github.com" className="project-link-btn" target="_blank" rel="noreferrer">
                  <IconGitHub /> Code
                </a>
                <a href="#" className="project-link-btn">
                  <IconExternalLink /> Site Live
                </a>
              </div>
            </div>
          </ProjectCard3D>

          {/* Projet 5 */}
          <ProjectCard3D>
            <div className="project-img-container">
              <div className="project-placeholder-art proj-art-5">
                <span>Club Universitaire</span>
              </div>
            </div>
            <div className="project-hover-overlay">
              <h3 className="project-info-title">Gestion des clubs</h3>
              <div className="project-badges">
                <span className="project-badge">Java</span>
                <span className="project-badge">JDBC</span>
                <span className="project-badge">MySQL</span>
                <span className="project-badge">JavaFX</span>
              </div>
              <div className="project-links">
                <a href="https://github.com" className="project-link-btn" target="_blank" rel="noreferrer">
                  <IconGitHub /> Code
                </a>
                <a href="#" className="project-link-btn">
                  <IconExternalLink /> Panel Admin
                </a>
              </div>
            </div>
          </ProjectCard3D>


        </div>

        {/* Bloc Contact CTA à la fin de la section projets */}
        <div className="projects-cta-banner fade-in-element">
          <div className="projects-cta-card">
            <h3 className="projects-cta-title">
              Vous avez un <em>projet</em> en tête ?
            </h3>
            <a href="#footer" className="projects-cta-btn" onClick={(e) => scrollToSection(e, 'footer')}>
              Me contacter &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* ── SECTION STATS (Chiffres clés animés) ── */}
      <section className="stats-section" id="stats">
        {/* Formes décoratives SVG en position absolue */}
        <svg className="stats-deco stats-deco--tl" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="10" cy="10" r="6" fill="#EAF248" opacity="0.5" />
          <circle cx="30" cy="20" r="3" fill="#EAF248" opacity="0.3" />
          <circle cx="55" cy="8"  r="4" fill="#EAF248" opacity="0.4" />
          <circle cx="70" cy="35" r="5" fill="#EAF248" opacity="0.2" />
          <circle cx="20" cy="50" r="2" fill="#EAF248" opacity="0.35" />
        </svg>
        <svg className="stats-deco stats-deco--tr" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M50 5 L55 20 L70 20 L58 30 L63 45 L50 35 L37 45 L42 30 L30 20 L45 20 Z" fill="#15171B" opacity="0.04" />
          <path d="M85 55 L88 65 L98 65 L90 72 L93 82 L85 76 L77 82 L80 72 L72 65 L82 65 Z" fill="#EAF248" opacity="0.2" />
        </svg>
        <svg className="stats-deco stats-deco--br" viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="0"  y="0"  width="18" height="18" rx="3" fill="#15171B" opacity="0.05" />
          <rect x="28" y="10" width="12" height="12" rx="2" fill="#EAF248" opacity="0.3" />
          <rect x="50" y="2"  width="20" height="20" rx="4" fill="#15171B" opacity="0.04" />
          <rect x="80" y="8"  width="14" height="14" rx="3" fill="#EAF248" opacity="0.22" />
        </svg>
        <svg className="stats-deco stats-deco--bl" viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <line x1="0"  y1="100" x2="80"  y2="0"  stroke="#15171B" strokeWidth="1" opacity="0.06" />
          <line x1="20" y1="100" x2="100" y2="0"  stroke="#15171B" strokeWidth="1" opacity="0.04" />
          <circle cx="60" cy="80" r="8"  fill="#EAF248" opacity="0.18" />
          <circle cx="15" cy="30" r="5"  fill="#EAF248" opacity="0.25" />
        </svg>

        <div className="stats-inner">
          <div className="stats-header fade-in-element">
            <span className="stats-label-top">En chiffres</span>
            <h2 className="stats-title">
              Des résultats <em>concrets</em>,<br /> des chiffres qui parlent
            </h2>
          </div>

          <div className="stats-grid fade-in-element">
            {/* Carte 1 – Années d'expérience */}
            <div className="stats-card stats-card--yellow" data-target="5" data-suffix="+">
              <div className="stats-card-deco">
                <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <circle cx="30" cy="30" r="28" stroke="currentColor" strokeWidth="1.5" fill="none" strokeDasharray="6 4" opacity="0.4"/>
                  <circle cx="30" cy="30" r="18" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.2"/>
                </svg>
              </div>
              <div className="stats-card-body">
                <div className="stats-number">
                  <span className="stats-count" data-target="5">0</span>
                  <span className="stats-suffix">+</span>
                </div>
                <div className="stats-caption">Années d'expérience</div>
                <div className="stats-sub">Ingénierie Mobile &amp; Full-Stack</div>
              </div>
            </div>

            {/* Carte 2 – Projets réalisés */}
            <div className="stats-card stats-card--dark" data-target="30" data-suffix="+">
              <div className="stats-card-deco">
                <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="5"  y="5"  width="22" height="22" rx="4" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.35"/>
                  <rect x="33" y="5"  width="22" height="22" rx="4" stroke="currentColor" strokeWidth="1"   fill="none" opacity="0.2"/>
                  <rect x="5"  y="33" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="1"   fill="none" opacity="0.2"/>
                  <rect x="33" y="33" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.35"/>
                </svg>
              </div>
              <div className="stats-card-body">
                <div className="stats-number">
                  <span className="stats-count" data-target="30">0</span>
                  <span className="stats-suffix">+</span>
                </div>
                <div className="stats-caption">Projets réalisés</div>
                <div className="stats-sub">Android · Flutter · Web</div>
              </div>
            </div>

            {/* Carte 3 – Technologies maîtrisées */}
            <div className="stats-card stats-card--light" data-target="20" data-suffix="+">
              <div className="stats-card-deco">
                <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M30 5 L55 18 L55 42 L30 55 L5 42 L5 18 Z" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.35"/>
                  <path d="M30 14 L46 23 L46 37 L30 46 L14 37 L14 23 Z" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.2"/>
                </svg>
              </div>
              <div className="stats-card-body">
                <div className="stats-number">
                  <span className="stats-count" data-target="20">0</span>
                  <span className="stats-suffix">+</span>
                </div>
                <div className="stats-caption">Technologies maîtrisées</div>
                <div className="stats-sub">Kotlin · Dart · React · Firebase…</div>
              </div>
            </div>

            {/* Carte 4 – Commits GitHub */}
            <div className="stats-card stats-card--accent" data-target="98" data-suffix="%">
              <div className="stats-card-deco">
                <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M30 5 L35 25 L55 25 L40 37 L46 57 L30 45 L14 57 L20 37 L5 25 L25 25 Z" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.35"/>
                </svg>
              </div>
              <div className="stats-card-body">
                <div className="stats-number">
                  <span className="stats-count" data-target="98">0</span>
                  <span className="stats-suffix">%</span>
                </div>
                <div className="stats-caption">Clients satisfaits</div>
                <div className="stats-sub">Taux de satisfaction moyen</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION BUSINESS (COMPÉTENCES & SERVICES) ── */}
      <section className="business-section" id="business">
        <h2 className="section-huge-title">Business</h2>
        <div className="business-intro fade-in-element">
          <div className="halftone-dots"></div>
          <p className="business-quote">
            Investissez dans des services mobiles qui procurent les <em>plus grandes sensations</em> de fluidité et la plus grande <em>joie d'usage</em>.
          </p>
        </div>

        {/* Grille de 12 compétences/services au style QQQ */}
        <div className="business-grid fade-in-element">
          <div className="business-card white">
            <div className="card-icon-container">
              <IconAndroid />
            </div>
            <h3 className="card-title">Android Native</h3>
            <span className="card-subtitle">KOTLIN / SDK</span>
          </div>

          <div className="business-card white">
            <div className="card-icon-container">
              <IconFlutter />
            </div>
            <h3 className="card-title">Flutter Mobile</h3>
            <span className="card-subtitle">DART / HYBRIDE</span>
          </div>

          <div className="business-card white">
            <div className="card-icon-container">
              <IconReact />
            </div>
            <h3 className="card-title">React Web</h3>
            <span className="card-subtitle">SPA & PWA</span>
          </div>

          <div className="business-card dark">
            <div className="card-icon-container">
              <IconKotlin />
            </div>
            <h3 className="card-title">Kotlin Dev</h3>
            <span className="card-subtitle">MODERNE & ROBUSTE</span>
          </div>

          <div className="business-card dark">
            <div className="card-icon-container">
              <IconJava />
            </div>
            <h3 className="card-title">Java Legacy</h3>
            <span className="card-subtitle">ROBUSTE / ENTREPRISE</span>
          </div>

          <div className="business-card white">
            <div className="card-icon-container">
              <IconDatabase />
            </div>
            <h3 className="card-title">Base de données</h3>
            <span className="card-subtitle">ROOM / SQLITE / ORM</span>
          </div>

          <div className="business-card white">
            <div className="card-icon-container">
              <IconAPI />
            </div>
            <h3 className="card-title">Intégration API</h3>
            <span className="card-subtitle">REST / KTOR / RETROFIT</span>
          </div>

          <div className="business-card gray">
            <div className="card-icon-container">
              <IconFirebase />
            </div>
            <h3 className="card-title">Firebase Cloud</h3>
            <span className="card-subtitle">FIRESTORE / AUTH / PUSH</span>
          </div>

          <div className="business-card white">
            <div className="card-icon-container">
              <IconGit />
            </div>
            <h3 className="card-title">Contrôle de Version</h3>
            <span className="card-subtitle">GIT / GITFLOW</span>
          </div>

          <div className="business-card dark">
            <div className="card-icon-container">
              <IconArchitecture />
            </div>
            <h3 className="card-title">Clean Architecture</h3>
            <span className="card-subtitle">MVVM / DI / SOLID</span>
          </div>

          <div className="business-card gray">
            <div className="card-icon-container">
              <IconDesign />
            </div>
            <h3 className="card-title">Design Mobile</h3>
            <span className="card-subtitle">UI / UX / ANIMATIONS</span>
          </div>

          <div className="business-card gray">
            <div className="card-icon-container">
              <IconState />
            </div>
            <h3 className="card-title">State Management</h3>
            <span className="card-subtitle">BLOC / REDUX / PROVIDER</span>
          </div>
        </div>

        {/* Bannière sombre de séparation */}
        <div className="dark-banner fade-in-element">
          <p className="dark-banner-text">
            Votre projet mobile est <em>sécurisé</em> grâce à des solutions logicielles <em>robustes</em> et de qualité.
          </p>
          <div className="dark-banner-star">
            <IconStar />
          </div>
        </div>
      </section>

      {/* ── SECTION ABOUT (À PROPOS) ── */}
      <section className="about-section" id="about">
        <h2 className="section-huge-title">About</h2>

        <div className="about-layout fade-in-element">
          {/* ── COLONNE GAUCHE : Photo + Décor ── */}
          <div className="about-photo-col">
            {/* Forme géométrique décorative en arrière-plan */}
            <div className="about-blob-wrapper">
              {/* Motif halftone derrière le blob */}
              <div className="about-halftone-bg"></div>
              {/* Blob SVG coloré en arrière-plan */}
              <svg
                className="about-blob-svg"
                viewBox="0 0 500 500"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M428,308Q390,366,345,401Q300,436,245,432Q190,428,148,392Q106,356,79,303Q52,250,67,190Q82,130,131,92Q180,54,238,47Q296,40,349,72Q402,104,435,177Q468,250,428,308Z"
                  fill="#EAF248"
                  opacity="0.45"
                />
              </svg>
              {/* Cercle décoratif secondaire */}
              <div className="about-circle-deco"></div>
              {/* Conteneur de la photo principale */}
              <div className="about-photo-frame">
                <img
                  src="/src/assets/hero.png"
                  alt="Saif Eddine Bouallegui – Ingénieur Mobile"
                  className="about-photo-img"
                  loading="lazy"
                />
                {/* Badge flottant d'expérience */}
                <div className="about-exp-badge">
                  <span className="about-exp-num">5+</span>
                  <span className="about-exp-label">ans d'expérience</span>
                </div>
              </div>
            </div>

            {/* Indicateur de disponibilité */}
            <div className="about-availability">
              <span className="about-avail-dot"></span>
              Disponible pour de nouveaux projets
            </div>
          </div>

          {/* ── COLONNE DROITE : Présentation & Compétences ── */}
          <div className="about-text-col">
            {/* Label de section */}
            <span className="about-label-top">À Propos de moi</span>
            <h3 className="about-title">
              Étudiant en Master <br />en <em>Ingénierie</em> du Développement Mobile
            </h3>

            {/* Trois paragraphes : Parcours, Expertise, Philosophie */}
            <div className="about-paragraphs">
              <p>
                Je suis actuellement étudiant en <strong>Master Professionnel en Ingénierie du Développement Mobile</strong>, avec une formation préalable en Informatique de Gestion et Business Information Systems.
              </p>
              <p>
                <strong>Passionné par les nouvelles technologies</strong> et le développement mobile, j'ai acquis une solide expérience à travers plusieurs projets web et mobiles académiques.
              </p>
              <p>
                Je suis particulièrement motivé à <strong>développer mes compétences</strong> et acquérir une expérience pratique significative à travers des stages et des projets réels.
              </p>
            </div>

            {/* Badges / Tags de compétences techniques */}
            <div className="about-skills">
              <span className="about-skills-label">Stack technique</span>
              <div className="about-skills-grid">
                {[
                  'Android', 'Flutter', 'React Native', 'React',
                  'Blockchain (Fondamentaux)', 'MySQL', 'SQLite',
                  'Figma', 'Canva', 'Java', 'Kotlin', 'Esprit d\'analyse',
                  'Travail en équipe', 'Créativité', 'Communication', 'Organisation',
                ].map((skill) => (
                  <span key={skill} className="about-skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            {/* Boutons d'action */}
            <div className="about-actions">
              <a
                href="/cv-saif-eddine-bouallegui.pdf"
                download
                className="about-btn about-btn--primary"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
                </svg>
                Télécharger mon CV
              </a>
              <a
                href="/about.html"
                className="about-btn about-btn--outline"
              >
                Lire ma bio complète
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION MEDIA (Métriques premium glassmorphiques) ── */}
      <section className="media-section" id="media">
        <h2 className="section-huge-title">Media</h2>
        
        {/* Ticker Marquee horizontal répétitif */}
        <div className="media-marquee-container fade-in-element">
          <div className="media-marquee-track">
            <div className="media-marquee-text">
              <span>Saif Eddine Bouallegui</span> <span className="dot"></span>
              <span>Mobile Engineering</span> <span className="dot"></span>
              <span>أنشط غيرك تنشط</span> <span className="dot"></span>
              <span>Kotlin & Flutter Specialist</span> <span className="dot"></span>
              
              <span>Saif Eddine Bouallegui</span> <span className="dot"></span>
              <span>Mobile Engineering</span> <span className="dot"></span>
              <span>أنشط غيرك تنشط</span> <span className="dot"></span>
              <span>Kotlin & Flutter Specialist</span> <span className="dot"></span>
            </div>
          </div>
        </div>

        {/* Grille de cartes statistiques premium glassmorphiques */}
        <div className="media-cards-grid fade-in-element">
          {/* Card GitHub */}
          <div className="glassmorphic-card">
            <div className="glass-bubble bubble-github">
              <IconGitHub />
            </div>
            <div className="stat-number">15k+</div>
            <div className="stat-label">Commits sur GitHub</div>
            <div className="card-line-indicator"></div>
          </div>

          {/* Card LinkedIn */}
          <div className="glassmorphic-card">
            <div className="glass-bubble bubble-linkedin">
              <IconLinkedIn />
            </div>
            <div className="stat-number">5k+</div>
            <div className="stat-label">Relations professionnelles</div>
            <div className="card-line-indicator"></div>
          </div>

          {/* Card Google Play */}
          <div className="glassmorphic-card">
            <div className="glass-bubble bubble-googleplay">
              <IconPlayStore />
            </div>
            <div className="stat-number">50k+</div>
            <div className="stat-label">Téléchargements d'apps</div>
            <div className="card-line-indicator"></div>
          </div>

          {/* Card StackOverflow */}
          <div className="glassmorphic-card">
            <div className="glass-bubble bubble-stackoverflow">
              <IconStackOverflow />
            </div>
            <div className="stat-number">Top 5%</div>
            <div className="stat-label">Contributeur Global</div>
            <div className="card-line-indicator"></div>
          </div>

          {/* Card YouTube */}
          <div className="glassmorphic-card">
            <div className="glass-bubble bubble-youtube">
              <IconYouTube />
            </div>
            <div className="stat-number">10k+</div>
            <div className="stat-label">Vues de tutoriels techniques</div>
            <div className="card-line-indicator"></div>
          </div>

          {/* Card Twitter / X */}
          <div className="glassmorphic-card">
            <div className="glass-bubble bubble-instagram">
              <IconTwitter />
            </div>
            <div className="stat-number">1.2k+</div>
            <div className="stat-label">Abonnés réseaux tech</div>
            <div className="card-line-indicator"></div>
          </div>
        </div>

        {/* Deuxième bannière de division sombre */}
        <div className="dark-banner fade-in-element" style={{ marginTop: '6rem' }}>
          <p className="dark-banner-text">
            Votre vision est <em>propulsée</em> par des technologies <em>robustes et de pointe</em>.
          </p>
          <div className="dark-banner-star">
            <IconStar />
          </div>
        </div>
      </section>

      {/* ── SECTION CONTACT ── */}
      <section className="contact-section" id="footer">
        {/* Formes décoratives de fond */}
        <div className="contact-deco-ring contact-deco-ring--1" aria-hidden="true"></div>
        <div className="contact-deco-ring contact-deco-ring--2" aria-hidden="true"></div>
        <svg className="contact-deco-dots" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {[0,1,2,3,4].map(row =>
            [0,1,2,3,4].map(col => (
              <circle
                key={`${row}-${col}`}
                cx={col * 40 + 10}
                cy={row * 40 + 10}
                r="3"
                fill="#EAF248"
                opacity={(row + col) % 3 === 0 ? 0.35 : 0.12}
              />
            ))
          )}
        </svg>

        <div className="contact-inner">
          {/* ── Col gauche : Titre + Info + Réseaux ── */}
          <div className="contact-left fade-in-element">
            <span className="contact-label-top">Travaillons ensemble</span>
            <h2 className="contact-big-title">
              Un projet<br />à <em>concrétiser</em>&nbsp;?
            </h2>
            <p className="contact-pitch">
              Que ce soit pour une application mobile, une architecture à repenser ou une collaboration freelance, je suis disponible et enthousiaste à l'idée d'en discuter.
            </p>

            {/* Mailto direct */}
            <a
              href="mailto:boualleguisaifeddine@gmail.com"
              className="contact-mailto"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              boualleguisaifeddine@gmail.com
            </a>

            {/* Séparateur */}
            <div className="contact-sep">
              <span className="contact-sep-line"></span>
              <span className="contact-sep-text">ou sur les réseaux</span>
              <span className="contact-sep-line"></span>
            </div>

            {/* Icônes réseaux sociaux */}
            <div className="contact-socials">
              <a href="https://linkedin.com/in/saif-eddine-bouallegui-317689825b" target="_blank" rel="noreferrer" className="contact-social-icon" title="LinkedIn">
                <IconLinkedIn />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="contact-social-icon" title="GitHub">
                <IconGitHub />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="contact-social-icon" title="Twitter / X">
                <IconTwitter />
              </a>
              <a href="https://wa.me/21620518373" target="_blank" rel="noreferrer" className="contact-social-icon contact-social-icon--whatsapp" title="WhatsApp">
                <IconWhatsApp />
              </a>
            </div>
          </div>

          {/* ── Col droite : Formulaire de contact ── */}
          <div className="contact-right fade-in-element">
            <ContactForm />
          </div>
        </div>

      </section>

      {/* ── FOOTER PRINCIPAL ── */}
      <footer className="site-footer" id="site-footer">
        {/* Halo décoratif jaune centré */}
        <div className="footer-halo" aria-hidden="true"></div>

        <div className="footer-inner">
          {/* Logo / Nom centré */}
          <div className="footer-brand">
            <span className="footer-brand-logo">S.E.B</span>
            <p className="footer-brand-tagline">Ingénieur Mobile &amp; Architecte logiciel</p>
          </div>

          {/* Réseaux sociaux en ligne horizontale */}
          <div className="footer-socials-row">
            <a href="https://linkedin.com/in/saif-eddine-bouallegui-317689825b" target="_blank" rel="noreferrer" className="footer-social-link" title="LinkedIn">
              <IconLinkedIn />
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="footer-social-link" title="GitHub">
              <IconGitHub />
              <span>GitHub</span>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-social-link" title="Twitter / X">
              <IconTwitter />
              <span>Twitter</span>
            </a>
            <a href="https://wa.me/21620518373" target="_blank" rel="noreferrer" className="footer-social-link footer-social-link--wa" title="WhatsApp">
              <IconWhatsApp />
              <span>WhatsApp</span>
            </a>
            <a href="mailto:boualleguisaifeddine@gmail.com" className="footer-social-link" title="Email">
              <IconEmail />
              <span>Email</span>
            </a>
          </div>

          {/* Séparateur fin */}
          <div className="footer-divider" aria-hidden="true"></div>

          {/* Copyright */}
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Saif Eddine Bouallegui. Tous droits réservés.
          </p>
        </div>
      </footer>

      {/* ── BOUTON WHATSAPP FLOTTANT ── */}
      <a
        href="https://wa.me/21620518373"
        className="whatsapp-fab"
        target="_blank"
        rel="noreferrer"
        aria-label="Contacter sur WhatsApp"
      >
        <IconWhatsApp />
      </a>

      {/* ── BOUTON RETOUR EN HAUT FLOTTANT ── */}
      <button
        className={`back-to-top ${showTop ? 'back-to-top--visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Retour en haut de page"
        title="Retour en haut"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
        </svg>
      </button>

      {/* ── CUSTOM CURSOR ── */}
      <CustomCursor />
    </>
  );
}

/* ═══════════════════════════════════
   COMPOSANT FORMULAIRE DE CONTACT
   ══════════════════════════════════ */
function ContactForm() {
  const [form, setForm] = React.useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = React.useState({});
  const [status, setStatus] = React.useState('idle'); // idle | sending | success | error

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      e.name = 'Votre nom doit comporter au moins 2 caractères.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Veuillez saisir une adresse e-mail valide.';
    if (!form.message.trim() || form.message.trim().length < 20)
      e.message = 'Votre message doit comporter au moins 20 caractères.';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Effacer l'erreur du champ en temps réel
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    // Simulation d'envoi via mailto (pas de backend requis)
    setStatus('sending');
    const subject = encodeURIComponent(form.subject || `Message de ${form.name}`);
    const body = encodeURIComponent(
      `Nom : ${form.name}\nEmail : ${form.email}\n\n${form.message}`
    );
    setTimeout(() => {
      window.location.href = `mailto:boualleguisaifeddine@gmail.com?subject=${subject}&body=${body}`;
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  return (
    <form className="cform" onSubmit={handleSubmit} noValidate>
      <div className="cform-row">
        {/* Nom */}
        <div className={`cform-field ${errors.name ? 'cform-field--error' : ''}`}>
          <label htmlFor="cf-name" className="cform-label">Nom complet</label>
          <input
            id="cf-name"
            name="name"
            type="text"
            className="cform-input"
            placeholder="Saif Eddine Bouallegui"
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
          />
          {errors.name && <span className="cform-error">{errors.name}</span>}
        </div>

        {/* Email */}
        <div className={`cform-field ${errors.email ? 'cform-field--error' : ''}`}>
          <label htmlFor="cf-email" className="cform-label">Adresse e-mail</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            className="cform-input"
            placeholder="vous@exemple.com"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
          />
          {errors.email && <span className="cform-error">{errors.email}</span>}
        </div>
      </div>

      {/* Sujet (optionnel) */}
      <div className="cform-field">
        <label htmlFor="cf-subject" className="cform-label">
          Sujet <span className="cform-optional">(optionnel)</span>
        </label>
        <input
          id="cf-subject"
          name="subject"
          type="text"
          className="cform-input"
          placeholder="Proposition de projet, question…"
          value={form.subject}
          onChange={handleChange}
        />
      </div>

      {/* Message */}
      <div className={`cform-field ${errors.message ? 'cform-field--error' : ''}`}>
        <label htmlFor="cf-message" className="cform-label">Message</label>
        <textarea
          id="cf-message"
          name="message"
          className="cform-input cform-textarea"
          placeholder="Décrivez votre projet, vos besoins, votre timeline…"
          rows="5"
          value={form.message}
          onChange={handleChange}
        />
        <span className="cform-char-count">
          {form.message.length} / 20 caractères minimum
        </span>
        {errors.message && <span className="cform-error">{errors.message}</span>}
      </div>

      {/* Bouton Envoyer */}
      <button
        type="submit"
        className={`cform-submit ${status === 'sending' ? 'cform-submit--loading' : ''} ${status === 'success' ? 'cform-submit--success' : ''}`}
        disabled={status === 'sending'}
      >
        {status === 'idle' && (
          <>
            Envoyer le message
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </>
        )}
        {status === 'sending' && <span className="cform-spinner"></span>}
        {status === 'success' && (
          <>
            ✓ Message ouvert dans votre client mail
          </>
        )}
      </button>

      {/* Message de confirmation */}
      {status === 'success' && (
        <div className="cform-success-banner">
          Votre client e-mail a été ouvert avec le message pré-rempli. Merci !
        </div>
      )}
    </form>
  );
}

export default App;
