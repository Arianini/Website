// Enhanced hero animation with gradient waves
(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) {
      console.error('Canvas element not found');
      return;
    }

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas to full viewport size
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Animated gradient waves
    const waves = [
      { y: 0, length: 0.01, amplitude: 100, frequency: 0.0005, speed: 0.5, opacity: 0.1 },
      { y: 0, length: 0.015, amplitude: 150, frequency: 0.0008, speed: -0.3, opacity: 0.15 },
      { y: 0, length: 0.012, amplitude: 120, frequency: 0.0006, speed: 0.4, opacity: 0.12 },
    ];

    // Floating particles
    const particles = [];
    const particleCount = 50;

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = `rgba(14, 165, 233, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Get theme color
    const getAccentColor = () => {
      const computedStyle = getComputedStyle(document.documentElement);
      const color = computedStyle.getPropertyValue('--accent').trim() || '#0ea5e9';
      return color;
    };

    // Convert hex to RGB
    function hexToRgb(hex) {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 14, g: 165, b: 233 };
    }

    let increment = 0;

    function animate() {
      // Get current theme
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      
      // Create gradient background based on theme
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      if (isLight) {
        // Light theme: soft light gradient
        gradient.addColorStop(0, 'rgba(226, 232, 240, 1)');
        gradient.addColorStop(0.5, 'rgba(203, 213, 225, 1)');
        gradient.addColorStop(1, 'rgba(226, 232, 240, 1)');
      } else {
        // Dark theme: original dark gradient  
        gradient.addColorStop(0, 'rgba(15, 23, 42, 1)');
        gradient.addColorStop(0.5, 'rgba(30, 41, 59, 1)');
        gradient.addColorStop(1, 'rgba(15, 23, 42, 1)');
      }
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw and update particles
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Draw connecting lines between nearby particles
      ctx.strokeStyle = 'rgba(14, 165, 233, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw waves
      const rgb = hexToRgb(getAccentColor());
      waves.forEach(wave => {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2);

        for (let x = 0; x < canvas.width; x++) {
          const y = wave.amplitude * Math.sin(x * wave.frequency + increment * wave.speed + wave.y);
          ctx.lineTo(x, canvas.height / 2 + y);
        }

        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();

        const waveGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        waveGradient.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
        waveGradient.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${wave.opacity})`);
        ctx.fillStyle = waveGradient;
        ctx.fill();
      });

      increment += 0.01;
      animationFrameId = requestAnimationFrame(animate);
    }

    animate();

    // Update colors when theme changes
    const observer = new MutationObserver(() => {
      // Colors will update on next frame
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  });
})();

// Background animation for Works and About pages
(() => {
  document.addEventListener('DOMContentLoaded', () => {
    // Only run on pages that aren't home
    const isHomePage = document.getElementById('hero');
    if (isHomePage) return;

    // Create canvas for background
    const canvas = document.createElement('canvas');
    canvas.id = 'page-bg-canvas';
    canvas.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: -1;
      pointer-events: none;
    `;
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Subtle particles
    const particles = [];
    const particleCount = 30;

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = Math.random() * 0.3 - 0.15;
        this.opacity = Math.random() * 0.3 + 0.1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = `rgba(14, 165, 233, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        // Add glow
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size * 3
        );
        gradient.addColorStop(0, `rgba(14, 165, 233, ${this.opacity * 0.5})`);
        gradient.addColorStop(1, 'rgba(14, 165, 233, 0)');
        ctx.fillStyle = gradient;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Animated grid lines
    let gridOffset = 0;

    function animate() {
      // Get current theme
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      
      // Clear with gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      if (isLight) {
        gradient.addColorStop(0, 'rgba(226, 232, 240, 1)');
        gradient.addColorStop(1, 'rgba(203, 213, 225, 1)');
      } else {
        gradient.addColorStop(0, 'rgba(15, 23, 42, 1)');
        gradient.addColorStop(1, 'rgba(30, 41, 59, 1)');
      }
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw subtle grid
      ctx.strokeStyle = isLight ? 'rgba(100, 116, 139, 0.05)' : 'rgba(14, 165, 233, 0.03)';
      ctx.lineWidth = 1;

      const gridSize = 50;
      gridOffset = (gridOffset + 0.2) % gridSize;

      // Vertical lines
      for (let x = -gridOffset; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = -gridOffset; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Update and draw particles
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Draw connecting lines
      ctx.strokeStyle = 'rgba(14, 165, 233, 0.08)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    }

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  });
})();