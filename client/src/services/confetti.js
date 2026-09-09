// Lightweight Zero-Dependency HTML5 Canvas Confetti Engine

export const triggerConfetti = (count = 100) => {
    try {
        const canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100vw';
        canvas.style.height = '100vh';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '99999';
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.scale(dpr, dpr);

        const colors = [
            '#ff7675', '#74b9ff', '#55efc4', '#ffeaa7', 
            '#a29bfe', '#fd79a8', '#00cec9', '#fab1a0', '#fdcb6e'
        ];

        const particles = [];
        for (let i = 0; i < count; i++) {
            particles.push({
                x: window.innerWidth / 2 + (Math.random() - 0.5) * 300,
                y: window.innerHeight / 2 - 100 + (Math.random() - 0.5) * 100,
                vx: (Math.random() - 0.5) * 18,
                vy: -Math.random() * 14 - 6,
                size: Math.random() * 8 + 6,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 12,
                opacity: 1,
                shape: Math.random() > 0.4 ? 'rect' : 'circle',
                gravity: 0.35 + Math.random() * 0.15,
                drag: 0.98
            });
        }

        let animationId;
        const startTime = Date.now();

        const render = () => {
            const elapsed = Date.now() - startTime;
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            let activeCount = 0;
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.vx *= p.drag;
                p.vy += p.gravity;
                p.rotation += p.rotationSpeed;

                if (elapsed > 1800) {
                    p.opacity -= 0.025;
                }

                if (p.opacity > 0 && p.y < window.innerHeight + 50) {
                    activeCount++;
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate((p.rotation * Math.PI) / 180);
                    ctx.globalAlpha = Math.max(0, p.opacity);
                    ctx.fillStyle = p.color;

                    if (p.shape === 'circle') {
                        ctx.beginPath();
                        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                        ctx.fill();
                    } else {
                        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
                    }
                    ctx.restore();
                }
            });

            if (activeCount > 0 && elapsed < 3500) {
                animationId = requestAnimationFrame(render);
            } else {
                cancelAnimationFrame(animationId);
                if (canvas && canvas.parentNode) {
                    canvas.parentNode.removeChild(canvas);
                }
            }
        };

        animationId = requestAnimationFrame(render);
    } catch (e) {
        console.error('Confetti animation error:', e);
    }
};

export default triggerConfetti;
