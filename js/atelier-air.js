// Hallmark Atelier Luminous Air Field (Canvas Design Skill)
// Slow, luminous limewash/amber veil that gently responds to pointer movement.
// Respects prefers-reduced-motion and pauses when tab is hidden.

export function initAtelierAir() {
  const canvas = document.getElementById('atelier-air-canvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  let t = 0;
  const pointer = { x: 0.5, y: 0.35, tx: 0.5, ty: 0.35 };

  function resize() {
    width = Math.max(320, Math.floor(window.innerWidth * 0.5));
    height = Math.max(240, Math.floor(window.innerHeight * 0.5));
    canvas.width = width;
    canvas.height = height;
  }

  function draw() {
    t += 0.004;
    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;

    ctx.clearRect(0, 0, width, height);

    const veils = [
      {
        cx: width * (0.28 + Math.sin(t) * 0.08 + (pointer.x - 0.5) * 0.12),
        cy: height * (0.25 + Math.cos(t * 0.8) * 0.06),
        r: Math.max(width, height) * 0.58,
        color: 'rgba(232, 218, 195, 0.34)',
      },
      {
        cx: width * (0.76 + Math.cos(t * 0.7) * 0.07 - (pointer.x - 0.5) * 0.1),
        cy: height * (0.62 + Math.sin(t * 0.9) * 0.08 + (pointer.y - 0.5) * 0.08),
        r: Math.max(width, height) * 0.52,
        color: 'rgba(186, 202, 218, 0.22)',
      },
      {
        cx: width * (0.5 + Math.sin(t * 0.5) * 0.1),
        cy: height * (0.45 + Math.cos(t * 0.6) * 0.07),
        r: Math.max(width, height) * 0.45,
        color: 'rgba(246, 239, 226, 0.28)',
      },
    ];

    for (const v of veils) {
      const grad = ctx.createRadialGradient(v.cx, v.cy, 0, v.cx, v.cy, v.r);
      grad.addColorStop(0, v.color);
      grad.addColorStop(1, 'rgba(244, 240, 232, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    rafId = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.tx = e.clientX / Math.max(1, window.innerWidth);
      pointer.ty = e.clientY / Math.max(1, window.innerHeight);
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      rafId = requestAnimationFrame(draw);
    }
  });

  rafId = requestAnimationFrame(draw);
}
