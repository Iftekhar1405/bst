import { useEffect, useRef, useState } from 'react';

const NotFoundComp = ({ isError = false }: { isError: boolean }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number | null>(null);
    const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

    const GROUND_Y = 230;
    const PLAYER_HEIGHT = 40;
    const PLAYER_WIDTH = 25;

    const player = useRef({
        x: 50,
        y: GROUND_Y - PLAYER_HEIGHT,
        width: PLAYER_WIDTH,
        height: PLAYER_HEIGHT,
        dy: 0,
        jumping: false,
        animFrame: 0, // For running animation
    });

    const gravity = 0.8;
    const jumpPower = -12;
    const frame = useRef(0);
    const nextObstacleFrame = useRef(100);
    const gameSpeed = useRef(5);
    const backgroundOffset = useRef(0);

    const gameOverRef = useRef(false);
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [highScore, setHighScore] = useState(0);
    const scoreRef = useRef(0);

    // Particle system for effects
    const particles = useRef<{ x: number, y: number, vx: number, vy: number, life: number, maxLife: number }[]>([]);

    // Cloud system for background
    const clouds = useRef<{ x: number, y: number, size: number, speed: number }[]>([]);

    const obstacles = useRef<
        { x: number; y: number; width: number; height: number; type: 'snake' | 'cactus' }[]
    >([]);

    const handleKeyDown = (e: KeyboardEvent) => {
        if ((e.code === 'Space' || e.code === 'ArrowUp') && !player.current.jumping && !gameOverRef.current) {
            e.preventDefault();
            player.current.dy = jumpPower;
            player.current.jumping = true;
            addJumpParticles();
        }
        if (e.code === 'Space' && gameOverRef.current) {
            e.preventDefault();
            resetGame();
        }
    };

    // Initialize clouds
    const initClouds = () => {
        clouds.current = [];
        for (let i = 0; i < 6; i++) {
            clouds.current.push({
                x: Math.random() * 1000,
                y: Math.random() * 80 + 20,
                size: Math.random() * 30 + 20,
                speed: Math.random() * 0.3 + 0.1
            });
        }
    };

    // Add particle effects
    const addJumpParticles = () => {
        for (let i = 0; i < 8; i++) {
            particles.current.push({
                x: player.current.x + player.current.width / 2,
                y: player.current.y + player.current.height,
                vx: (Math.random() - 0.5) * 4,
                vy: Math.random() * -3 - 1,
                life: 30,
                maxLife: 30
            });
        }
    };

    const addCollisionParticles = (x: number, y: number) => {
        for (let i = 0; i < 15; i++) {
            particles.current.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8,
                life: 40,
                maxLife: 40
            });
        }
    };

    const getRandomObstacleInterval = () => {
        return Math.floor(Math.random() * 80) + 50;
    };

    const getRandomObstacleType = (): 'snake' | 'cactus' => {
        return Math.random() > 0.6 ? 'cactus' : 'snake';
    };

    const resetGame = () => {
        gameOverRef.current = false;
        setGameOver(false);
        player.current = {
            x: 50,
            y: GROUND_Y - PLAYER_HEIGHT,
            width: PLAYER_WIDTH,
            height: PLAYER_HEIGHT,
            dy: 0,
            jumping: false,
            animFrame: 0,
        };
        obstacles.current = [];
        particles.current = [];
        scoreRef.current = 0;
        setScore(0);
        frame.current = 0;
        gameSpeed.current = 5;
        backgroundOffset.current = 0;
        nextObstacleFrame.current = getRandomObstacleInterval();
        initClouds();
        animationRef.current = requestAnimationFrame(loop);
    };

    // Enhanced human with running animation
    const drawHuman = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, animFrame: number) => {
        const headRadius = width * 0.3;
        const bodyHeight = height * 0.6;
        const legHeight = height * 0.3;
        const runOffset = Math.sin(animFrame * 0.3) * 2;

        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.beginPath();
        ctx.ellipse(x + width / 2, GROUND_Y + 5, width * 0.6, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Head with hat
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(x + width / 2, y + headRadius, headRadius, 0, Math.PI * 2);
        ctx.fill();

        // Hat
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(x + width * 0.1, y + headRadius * 0.3, width * 0.8, headRadius * 0.4);
        ctx.fillRect(x + width * 0.05, y + headRadius * 0.6, width * 0.9, headRadius * 0.2);

        // Face
        ctx.fillStyle = '#000000';
        ctx.fillRect(x + width * 0.35, y + headRadius * 0.8, 2, 2); // Eye
        ctx.fillRect(x + width * 0.55, y + headRadius * 0.8, 2, 2); // Eye
        ctx.fillRect(x + width * 0.4, y + headRadius * 1.2, width * 0.2, 1); // Mouth

        // Body
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(x + width * 0.25, y + headRadius * 2, width * 0.5, bodyHeight);

        // Arms (animated)
        const armSwing = Math.sin(animFrame * 0.4) * 0.2;
        ctx.save();
        ctx.translate(x + width * 0.1, y + headRadius * 2 + bodyHeight * 0.2);
        ctx.rotate(armSwing);
        ctx.fillRect(0, 0, width * 0.15, bodyHeight * 0.4);
        ctx.restore();

        ctx.save();
        ctx.translate(x + width * 0.75, y + headRadius * 2 + bodyHeight * 0.2);
        ctx.rotate(-armSwing);
        ctx.fillRect(0, 0, width * 0.15, bodyHeight * 0.4);
        ctx.restore();

        // Legs (animated when not jumping)
        ctx.fillStyle = '#1f2937';
        if (!player.current.jumping) {
            const legSwing = Math.sin(animFrame * 0.5) * 0.3;
            ctx.save();
            ctx.translate(x + width * 0.3, y + headRadius * 2 + bodyHeight);
            ctx.rotate(legSwing);
            ctx.fillRect(0, 0, width * 0.2, legHeight);
            ctx.restore();

            ctx.save();
            ctx.translate(x + width * 0.5, y + headRadius * 2 + bodyHeight);
            ctx.rotate(-legSwing);
            ctx.fillRect(0, 0, width * 0.2, legHeight);
            ctx.restore();
        } else {
            ctx.fillRect(x + width * 0.3, y + headRadius * 2 + bodyHeight, width * 0.2, legHeight);
            ctx.fillRect(x + width * 0.5, y + headRadius * 2 + bodyHeight, width * 0.2, legHeight);
        }
    };

    // Enhanced snake with animation
    const drawSnake = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number) => {
        const segmentHeight = height / 4;
        const wiggle = Math.sin(frame.current * 0.1) * 2;

        // Snake body with wiggle effect
        ctx.fillStyle = '#059669';

        for (let i = 0; i < 4; i++) {
            const segmentY = y + i * segmentHeight;
            const segmentWidth = width - Math.abs(wiggle) * 0.5;
            const segmentX = x + Math.sin(frame.current * 0.1 + i) * 1.5;

            ctx.fillRect(segmentX, segmentY, segmentWidth, segmentHeight);

            // Snake pattern
            ctx.fillStyle = '#065f46';
            ctx.fillRect(segmentX + segmentWidth * 0.2, segmentY + segmentHeight * 0.3, segmentWidth * 0.6, segmentHeight * 0.4);
            ctx.fillStyle = '#059669';
        }

        // Snake head
        ctx.fillStyle = '#10b981';
        ctx.fillRect(x + wiggle, y, width, segmentHeight);

        // Eyes
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(x + width * 0.2 + wiggle, y + segmentHeight * 0.2, 3, 3);
        ctx.fillRect(x + width * 0.6 + wiggle, y + segmentHeight * 0.2, 3, 3);

        // Forked tongue
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + width * 0.4 + wiggle, y);
        ctx.lineTo(x + width * 0.35 + wiggle, y - 5);
        ctx.moveTo(x + width * 0.4 + wiggle, y);
        ctx.lineTo(x + width * 0.45 + wiggle, y - 5);
        ctx.stroke();
    };

    // Desert cactus obstacle
    const drawCactus = (ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number) => {
        // Main trunk
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(x + width * 0.3, y, width * 0.4, height);

        // Left arm
        ctx.fillRect(x, y + height * 0.3, width * 0.4, width * 0.3);
        ctx.fillRect(x, y + height * 0.3, width * 0.2, height * 0.4);

        // Right arm
        ctx.fillRect(x + width * 0.6, y + height * 0.5, width * 0.4, width * 0.3);
        ctx.fillRect(x + width * 0.8, y + height * 0.5, width * 0.2, height * 0.3);

        // Cactus spines
        ctx.strokeStyle = '#166534';
        ctx.lineWidth = 1;
        for (let i = 0; i < height; i += 8) {
            ctx.beginPath();
            ctx.moveTo(x + width * 0.25, y + i);
            ctx.lineTo(x + width * 0.15, y + i);
            ctx.moveTo(x + width * 0.75, y + i);
            ctx.lineTo(x + width * 0.85, y + i);
            ctx.stroke();
        }

        // Flower on top
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(x + width * 0.5, y - 3, 4, 0, Math.PI * 2);
        ctx.fill();
    };

    // Draw clouds
    const drawClouds = (ctx: CanvasRenderingContext2D) => {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        for (const cloud of clouds.current) {
            ctx.beginPath();
            ctx.arc(cloud.x, cloud.y, cloud.size * 0.6, 0, Math.PI * 2);
            ctx.arc(cloud.x + cloud.size * 0.5, cloud.y, cloud.size * 0.8, 0, Math.PI * 2);
            ctx.arc(cloud.x + cloud.size, cloud.y, cloud.size * 0.6, 0, Math.PI * 2);
            ctx.fill();
        }
    };

    // Draw particles
    const drawParticles = (ctx: CanvasRenderingContext2D) => {
        for (let i = particles.current.length - 1; i >= 0; i--) {
            const p = particles.current[i];
            const alpha = p.life / p.maxLife;

            ctx.fillStyle = `rgba(255, 193, 7, ${alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            ctx.fill();

            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.2; // Gravity on particles
            p.life--;

            if (p.life <= 0) {
                particles.current.splice(i, 1);
            }
        }
    };

    const update = () => {
        const p = player.current;
        p.dy += gravity;
        p.y += p.dy;
        p.animFrame++;

        if (p.y > GROUND_Y - p.height) {
            p.y = GROUND_Y - p.height;
            p.dy = 0;
            p.jumping = false;
        }

        // Gradually increase game speed
        gameSpeed.current = Math.min(8, 5 + scoreRef.current * 0.001);
        backgroundOffset.current += gameSpeed.current * 0.5;

        // Update clouds
        for (const cloud of clouds.current) {
            cloud.x -= cloud.speed;
            if (cloud.x < -cloud.size * 2) {
                cloud.x = 850;
                cloud.y = Math.random() * 80 + 20;
            }
        }

        // Add obstacles
        if (frame.current >= nextObstacleFrame.current) {
            const obstacleType = getRandomObstacleType();
            obstacles.current.push({
                x: 800,
                y: GROUND_Y - (obstacleType === 'cactus' ? 45 : 35),
                width: obstacleType === 'cactus' ? 30 : 25,
                height: obstacleType === 'cactus' ? 45 : 35,
                type: obstacleType
            });
            nextObstacleFrame.current = frame.current + getRandomObstacleInterval();
        }

        // Move & check collisions
        const newObstacles = [];
        for (const obs of obstacles.current) {
            obs.x -= gameSpeed.current;

            const collided =
                p.x < obs.x + obs.width - 5 &&
                p.x + p.width > obs.x + 5 &&
                p.y < obs.y + obs.height - 5 &&
                p.y + p.height > obs.y + 5;

            if (collided) {
                gameOverRef.current = true;
                setGameOver(true);
                addCollisionParticles(p.x + p.width / 2, p.y + p.height / 2);
                if (scoreRef.current > highScore) {
                    setHighScore(scoreRef.current);
                }
                cancelAnimationFrame(animationRef.current!);
                return;
            }

            if (obs.x + obs.width > 0) {
                newObstacles.push(obs);
            }
        }

        obstacles.current = newObstacles;
        scoreRef.current += 1;
        setScore(scoreRef.current);
        frame.current++;
    };

    const draw = () => {
        const ctx = ctxRef.current;
        if (!ctx) return;

        // Desert sky gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, '#fbbf24');
        gradient.addColorStop(0.7, '#f59e0b');
        gradient.addColorStop(1, '#d97706');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 800, 300);

        drawClouds(ctx);

        // Desert mountains background
        ctx.fillStyle = '#a3a3a3';
        ctx.beginPath();
        ctx.moveTo(-50, GROUND_Y);
        ctx.lineTo(100, 150);
        ctx.lineTo(200, 180);
        ctx.lineTo(350, 120);
        ctx.lineTo(500, 160);
        ctx.lineTo(650, 140);
        ctx.lineTo(850, 170);
        ctx.lineTo(850, GROUND_Y);
        ctx.closePath();
        ctx.fill();

        // Ground with sand texture
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(0, GROUND_Y, 800, 70);

        // Sand dunes
        for (let i = 0; i < 800; i += 40) {
            ctx.fillStyle = '#f59e0b';
            ctx.beginPath();
            ctx.ellipse(i + (backgroundOffset.current % 40), GROUND_Y + 20, 20, 8, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        // Ground line
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, GROUND_Y);
        ctx.lineTo(800, GROUND_Y);
        ctx.stroke();

        // Player
        const p = player.current;
        drawHuman(ctx, p.x, p.y, p.width, p.height, p.animFrame);

        // Obstacles
        for (const obs of obstacles.current) {
            if (obs.type === 'snake') {
                drawSnake(ctx, obs.x, obs.y, obs.width, obs.height);
            } else {
                drawCactus(ctx, obs.x, obs.y, obs.width, obs.height);
            }
        }

        drawParticles(ctx);

        // UI
        ctx.fillStyle = '#1f2937';
        ctx.font = 'bold 24px serif';
        ctx.fillText(`Score: ${scoreRef.current}`, 20, 40);
        ctx.font = '16px serif';
        ctx.fillText(`Speed: ${gameSpeed.current.toFixed(1)}x`, 20, 65);
        if (highScore > 0) {
            ctx.fillText(`Best: ${highScore}`, 20, 85);
        }

        // Game over screen
        if (gameOverRef.current) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
            ctx.fillRect(0, 0, 800, 300);

            ctx.fillStyle = '#fbbf24';
            ctx.font = 'bold 36px serif';
            ctx.textAlign = 'center';
            ctx.fillText('GAME OVER!', 400, 100);

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 24px serif';
            ctx.fillText(`Final Score: ${scoreRef.current}`, 400, 140);

            if (scoreRef.current === highScore && highScore > 0) {
                ctx.fillStyle = '#fbbf24';
                ctx.font = '20px serif';
                ctx.fillText('🏆 NEW HIGH SCORE! 🏆', 400, 170);
            }

            ctx.fillStyle = '#d1d5db';
            ctx.font = '18px serif';
            ctx.fillText('Press SPACE or click "Play Again"', 400, 200);
            ctx.textAlign = 'left';
        }
    };

    const loop = () => {
        if (gameOverRef.current) return;
        update();
        draw();
        animationRef.current = requestAnimationFrame(loop);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (ctx) ctxRef.current = ctx;

        window.addEventListener('keydown', handleKeyDown);
        nextObstacleFrame.current = getRandomObstacleInterval();
        initClouds();
        animationRef.current = requestAnimationFrame(loop);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, []);

    return (
        <div className='min-h-screen bg-gradient-to-br from-orange-200 via-yellow-200 to-orange-300 flex flex-col items-center justify-center p-4'>
            <div className='text-center mb-8'>
                <h1 className='text-8xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4'>
                    {isError ? 'ERROR' : '404'}
                </h1>
                <h2 className='text-3xl font-semibold text-orange-800 mb-2'>
                    {isError ? 'Something went wrong' : 'Lost in the Desert'}
                </h2>
                <p className='text-orange-700 mb-6 max-w-md leading-relaxed'>
                    {isError ? 'Our servers encountered a sandstorm! We\'ll fix it shortly.' : "This page wandered off into the desert and got lost!"}
                    While we search for it, help our desert explorer survive the wild!
                </p>
            </div>

            <div className='bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-6 border border-orange-200'>
                <div className='text-center mb-6'>
                    <h3 className='text-2xl font-bold text-orange-800 mb-2 flex items-center justify-center gap-2'>
                        🏜️ Desert Survival 🐍
                    </h3>
                    <p className='text-orange-600 mb-2'>Help the explorer jump over desert dangers!</p>
                    <div className='flex flex-wrap justify-center gap-4 text-sm text-orange-500'>
                        <span>🎮 SPACE/↑ to Jump</span>
                        <span>📊 Score: {score}</span>
                        {highScore > 0 && <span>🏆 Best: {highScore}</span>}
                    </div>
                </div>

                <div className='border-4 border-orange-300 rounded-xl overflow-hidden shadow-inner bg-gradient-to-b from-yellow-100 to-orange-100'>
                    <canvas
                        ref={canvasRef}
                        width={800}
                        height={300}
                        className='block cursor-pointer'
                        onClick={() => gameOver && resetGame()}
                    />
                </div>

                <div className='text-center mt-6'>
                    <button
                        onClick={resetGame}
                        disabled={!gameOver}
                        className={`font-bold py-3 px-8 rounded-xl transition-all duration-300 transform ${gameOver
                                ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg hover:shadow-xl hover:scale-105'
                                : 'bg-orange-200 text-orange-400 cursor-not-allowed'
                            }`}
                    >
                        {gameOver ? '🎮 Play Again' : '🏃‍♂️ Running...'}
                    </button>
                </div>
            </div>

            <div className='text-center space-x-4'>
                <button
                    onClick={() => window.history.back()}
                    className='bg-orange-500/80 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 backdrop-blur-sm'
                >
                    ← Go Back
                </button>
                <button
                    onClick={() => window.location.href = '/'}
                    className='bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg'
                >
                    🏠 Go Home
                </button>
            </div>
        </div>
    );
}

export default NotFoundComp