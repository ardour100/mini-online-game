import { useState, useEffect, useCallback } from 'react';

 export default function FruitBasketClass() {
  const [basketX, setBasketX] = useState(150);
  const [fruits, setFruits] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [started, setStarted] = useState(false);

  const handleKeyDown = useCallback((e) => {
    if (!started || gameOver) return;

    if (e.key === 'ArrowLeft') {
      setBasketX(prevBasketX => Math.max(0, prevBasketX - 25));
    } else if (e.key === 'ArrowRight') {
      setBasketX(prevBasketX => Math.min(300, prevBasketX + 25));
    }
  }, [started, gameOver]);

  // Spawn a new fruit every 1 second
  const spawnFruit = useCallback(() => {
    if (!started || gameOver) return;

    const colors = ['black', 'red', 'green', 'blue', 'orange'];
    const newFruit = {
      id: Math.random(),
      x: Math.random() * 80,
      y: 0,
      color: colors[Math.floor(Math.random() * colors.length)]
    };

    setFruits(prevFruits => [...prevFruits, newFruit]);
  }, [started, gameOver]);

  // The 30ms Game Engine (Falling & Collision Check)
  const gameLoop = useCallback(() => {
    if (!started || gameOver) return;

    setFruits(prevFruits => {
      let nextScore = score;
      let nextGameOver = gameOver;

      const updatedFruits = prevFruits
        .map(fruit => ({ ...fruit, y: fruit.y + 1 })) // Drop 8px
        .filter(fruit => {
          const hitBasket = fruit.y > 85 && Math.abs((fruit.x * 3.5) - basketX) < 50;

          if (hitBasket) {
            if (fruit.color === 'black') {
              nextGameOver = true;
            } else {
              nextScore += 2;
            }
            return false;
          }
          return fruit.y < 100;
        });
        if (nextScore !== score) setScore(nextScore);
        if (nextGameOver !== gameOver) setGameOver(nextGameOver);

        return updatedFruits;
    });
  }, [started, gameOver, score, basketX]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);

    const spawnInterval = setInterval(spawnFruit, 1000);
    const gameTicker = setInterval(gameLoop, 30);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(spawnInterval);
      clearInterval(gameTicker);
    };
  }, [handleKeyDown, spawnFruit, gameLoop]);

    if (gameOver) {
      return <div className="end-screen">Game Over! Final Score: {score}</div>;
    }

    return (
      <div className="game-screen" style={{ backgroundColor: '#eee', height: '80vh', aspectRatio: '1/1.7', position: 'relative', overflow: 'hidden' }}>
        <div className="score-count" style={{ position: 'absolute', top: 10, left: 10 }}>
          Score: {score}
        </div>

        {!started && (
          <button
            type="button"
            onClick={() => setStarted(true)}
            style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1 }}
          >
            Start
          </button>
        )}

        {/* Render Fruits */}
        {fruits.map(fruit => (
          <div
            key={fruit.id}
            style={{
              position: 'absolute',
              top: `${fruit.y}%`,
              left: `${fruit.x}%`,
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: fruit.color
            }}
          />
        ))}

        {/* Render Basket */}
        <img
          src="path-to-your-basket-image.png"
          alt="Basket"
          style={{
            position: 'absolute',
            bottom: '20px',
            left: `${basketX}px`,
            width: '100px',
            transition: 'left 0.1s ease-out'
          }}
        />
      </div>
    );
  }
