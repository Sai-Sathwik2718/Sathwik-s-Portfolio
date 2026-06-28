/* ============================================
   MAIN.JS — Senior Motion UX & Interactive Telemetry
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. GLOBAL SECTION REVEAL (FADE UP & UNBLUR)
  const style = document.createElement('style');
  style.textContent = `
    .motion-reveal {
      opacity: 0;
      transform: translateY(20px);
      filter: blur(5px);
      transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), 
                  transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), 
                  filter 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .motion-reveal.motion-active {
      opacity: 1;
      transform: translateY(0);
      filter: blur(0px);
    }
    .stagger-card {
      opacity: 0;
      transform: translateY(15px) scale(0.98);
      transition: opacity 0.5s ease-out, transform 0.5s ease-out;
    }
    .stagger-card.card-active {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  `;
  document.head.appendChild(style);

  if (!prefersReducedMotion) {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => section.classList.add('motion-reveal'));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-active');
          
          // Stagger children inside grids (Projects, Skills, Certs)
          const cards = entry.target.querySelectorAll('.grid > div');
          cards.forEach((card, idx) => {
            card.classList.add('stagger-card');
            setTimeout(() => {
              card.classList.add('card-active');
            }, idx * 100);
          });

          sectionObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    sections.forEach(sec => sectionObserver.observe(sec));
  }

  // 2. HERO DECODING / TYPING EFFECT
  const typedEl = document.getElementById('typed-text');
  if (typedEl) {
    const phrases = [
      'Full-Stack AI & Software Engineer',
      'Data Platform Developer',
      'Autonomous AI Agent Specialist'
    ];
    let phraseIdx = 0, charIdx = 0, isDeleting = false;

    function typeEffect() {
      const current = phrases[phraseIdx];
      if (isDeleting) {
        typedEl.textContent = current.substring(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(typeEffect, 400);
          return;
        }
        setTimeout(typeEffect, 40);
      } else {
        typedEl.textContent = current.substring(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          isDeleting = true;
          setTimeout(typeEffect, 2200);
          return;
        }
        setTimeout(typeEffect, 75);
      }
    }
    setTimeout(typeEffect, 500);
  }

  // 3. NEURAL NETWORK TELEMETRY CANVAS
  const canvas = document.getElementById('particles-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const nodes = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.5 + 1
    }));

    function drawNeuralNetwork() {
      ctx.clearRect(0, 0, width, height);

      nodes.forEach(node => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.fill();
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawNeuralNetwork);
    }
    drawNeuralNetwork();
  }

});
