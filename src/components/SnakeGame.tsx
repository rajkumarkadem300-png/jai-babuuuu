import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Terminal, RefreshCw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isGameStarted, setIsGameStarted] = useState(false);
  
  const directionRef = useRef(direction);
  const moveProcessedRef = useRef(true);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const onSnake = currentSnake.some(
        (s) => s.x === newFood.x && s.y === newFood.y
      );
      if (!onSnake) break;
    }
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsGameStarted(true);
    generateFood(INITIAL_SNAKE);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }

      if (!isGameStarted || isGameOver) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          resetGame();
        }
        return;
      }

      if (!moveProcessedRef.current) return;

      const { x: dx, y: dy } = directionRef.current;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (dy !== 1) { setDirection({ x: 0, y: -1 }); moveProcessedRef.current = false; }
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (dy !== -1) { setDirection({ x: 0, y: 1 }); moveProcessedRef.current = false; }
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (dx !== 1) { setDirection({ x: -1, y: 0 }); moveProcessedRef.current = false; }
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (dx !== -1) { setDirection({ x: 1, y: 0 }); moveProcessedRef.current = false; }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameStarted, isGameOver]);

  useEffect(() => {
    if (!isGameStarted || isGameOver) return;

    const currentSpeed = Math.max(50, BASE_SPEED - Math.floor(score / 5) * 8);

    const gameLoop = setInterval(() => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        if (
          newHead.x < 0 || newHead.x >= GRID_SIZE ||
          newHead.y < 0 || newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some((s) => s.x === newHead.x && s.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          generateFood(newSnake);
        } else {
          newSnake.pop();
        }

        moveProcessedRef.current = true;
        return newSnake;
      });
    }, currentSpeed);

    return () => clearInterval(gameLoop);
  }, [isGameStarted, isGameOver, food, generateFood, score]);

  return (
    <div className="flex flex-col items-center w-full max-w-[440px] xl:max-w-[480px]">
      {/* Glitchy Score Header */}
      <div className="w-full flex justify-between items-center mb-6 px-5 py-4 bg-[#000] border-2 border-[#0ff] relative group">
        {/* Decoration */}
        <div className="absolute top-[-4px] left-[-4px] w-4 h-4 border-t-2 border-l-2 border-[#f0f]" />
        <div className="absolute bottom-[-4px] right-[-4px] w-4 h-4 border-b-2 border-r-2 border-[#f0f]" />
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#f0f] opacity-20 pointer-events-none group-hover:animate-pulse" />
        
        <div className="flex items-center gap-3 text-[#0ff] font-sans text-3xl font-bold uppercase delay-150">
          <Cpu className="w-8 h-8 text-[#0ff] animate-pulse" />
          <span className="tracking-widest">
            SCORE <span className="text-[#f0f] ml-2 block w-24 text-right glitch-text text-4xl" data-text={score.toString().padStart(4, '0')}>{score.toString().padStart(4, '0')}</span>
          </span>
        </div>
        <div className="text-xs text-[#0ff]/50 font-mono tracking-[0.3em] uppercase rotate-90 origin-right absolute right-5 top-4">
          SYS.RUN
        </div>
      </div>

      {/* Main Game Screen */}
      <div className="relative w-full aspect-square bg-[#000] border-4 border-[#0ff] overflow-hidden group">
        {/* Game Glitch OVERLAY */}
        <div className="absolute inset-0 bg-[#f0f]/5 mix-blend-color-burn pointer-events-none z-30" />
        <div className="absolute top-1/4 left-[-10%] w-[120%] h-4 bg-[#0ff]/20 z-30 pointer-events-none skew-y-3 mix-blend-screen animate-pulse" />
        
        <div 
          className="absolute inset-0 opacity-[0.2] pointer-events-none"
          style={{
             backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.4) 1px, transparent 1px)',
             backgroundSize: `${100/GRID_SIZE}% ${100/GRID_SIZE}%`
          }}
        />

        <div className="relative w-full h-full z-10">
          <motion.div
            className="absolute bg-[#f0f]"
            style={{
              width: `${100 / GRID_SIZE}%`, height: `${100 / GRID_SIZE}%`,
              left: `${(food.x / GRID_SIZE) * 100}%`, top: `${(food.y / GRID_SIZE) * 100}%`,
            }}
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 1, ease: "steps(2)" }}
          />

          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className={`absolute ${
                  isHead ? 'bg-[#fff] border-2 border-[#0ff]' : 'bg-[#0ff] opacity-80'
                }`}
                style={{
                  width: `${100 / GRID_SIZE}%`, height: `${100 / GRID_SIZE}%`,
                  left: `${(segment.x / GRID_SIZE) * 100}%`, top: `${(segment.y / GRID_SIZE) * 100}%`,
                }}
              />
            );
          })}
        </div>

        <AnimatePresence>
          {!isGameStarted && !isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#000]/80 flex flex-col items-center justify-center z-40 backdrop-grayscale"
            >
              <button 
                onClick={resetGame}
                className="group flex flex-col items-center gap-4 hover:scale-105 transition-transform outline-none"
              >
                <div className="flex items-center gap-3 p-4 bg-[#0ff] text-[#000] border-2 border-[#fff] hover:bg-[#f0f] hover:text-[#fff] transition-colors focus:outline-none">
                  <Terminal className="w-8 h-8" />
                  <span className="font-bold font-sans text-2xl tracking-widest uppercase glitch-text" data-text="START_SYS">
                    START_SYS
                  </span>
                </div>
              </button>
            </motion.div>
          )}

          {isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="absolute inset-0 bg-[#f00]/20 flex flex-col items-center justify-center z-40 px-6 text-center border-4 border-[#f00]"
            >
              {/* Scanline red glitch */}
              <div className="absolute inset-0 bg-repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,0,0,0.2) 2px, rgba(255,0,0,0.2) 4px) pointer-events-none" />
              
              <h2 className="text-5xl font-bold text-[#fff] font-sans mb-2 z-10 glitch-text uppercase bg-[#f00] px-2" data-text="FATAL_ERR">FATAL_ERR</h2>
              <p className="text-[#0ff] mb-8 font-mono text-xl z-10 bg-[#000] border border-[#0ff] px-4 py-2 uppercase">
                <span className="text-[#fff]">OUTPUT:</span> {score}
              </p>
              <button 
                onClick={resetGame}
                className="flex items-center gap-3 px-8 py-3 bg-[#000] border-2 border-[#0ff] text-[#0ff] hover:bg-[#0ff] hover:text-[#000] font-sans font-bold text-2xl uppercase transition-colors z-10 focus:outline-none"
              >
                <RefreshCw className="w-6 h-6" /> REBOOT
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="mt-8 px-6 py-2 border-2 border-[#f0f] text-[#f0f] bg-[#000] font-mono text-sm uppercase tracking-widest flex items-center justify-center gap-4 w-full">
         <span className="text-[#fff] opacity-50">INPUT:</span>
         <span>W A S D</span>
         <span className="opacity-50">||</span>
         <span>ARROWS</span>
      </div>
    </div>
  );
}
