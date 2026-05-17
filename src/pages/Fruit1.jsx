import { Component } from 'react';

export default class FruitBasketClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      basketX: 150,
      fruits: [],
      score: 0,
      gameOver: false,
      started: false
    };
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.gameLoop = this.gameLoop.bind(this);
    this.spawnFruit = this.spawnFruit.bind(this);
  }

  componentDidMount() {
    window.addEventListener('keydown', this.handleKeyDown);

    this.spawnInterval = setInterval(this.spawnFruit, 1000);
    this.gameTicker = setInterval(this.gameLoop, 30);
  }

  componentWillUnmount() {
    window.removeEventListener('keydown', this.handleKeyDown);
    clearInterval(this.spawnInterval);
    clearInterval(this.gameTicker);
  }

  // Handle Basket Movement
  handleKeyDown(e) {
    if (!this.state.started || this.state.gameOver) return;

    if (e.key === 'ArrowLeft') {
      this.setState(prevState => ({ basketX: Math.max(0, prevState.basketX - 25) }));
    } else if (e.key === 'ArrowRight') {
      this.setState(prevState => ({ basketX: Math.min(300, prevState.basketX + 25) }));
    }
  }

  // Spawn a new fruit every 1 second
  spawnFruit() {
    if (!this.state.started || this.state.gameOver) return;

    const colors = ['black', 'red', 'green', 'blue', 'orange'];
    const newFruit = {
      id: Math.random(),
      x: Math.random() * 80, // Random percentage across the screen
      y: 0,
      color: colors[Math.floor(Math.random() * colors.length)]
    };

    this.setState(prevState => ({
      fruits: [...prevState.fruits, newFruit]
    }));
  }

  // The 30ms Game Engine (Falling & Collision Check)
  gameLoop() {
    if (!this.state.started || this.state.gameOver) return;

    this.setState(prevState => {
      let score = prevState.score;
      let gameOver = prevState.gameOver;

      const updatedFruits = prevState.fruits
        .map(fruit => ({ ...fruit, y: fruit.y + 1 })) // Drop 8px
        .filter(fruit => {
          // Simple collision math: Does fruit Y hit basket Y range?
          const hitBasket = fruit.y > 85 && Math.abs((fruit.x * 3.5) - prevState.basketX) < 50;

          if (hitBasket) {
            if (fruit.color === 'black') {
              gameOver = true;
            } else {
              score += 2;
            }
            return false; // Remove fruit from screen
          }
          return fruit.y < 100; // Keep fruit if it hasn't fallen off bottom
        });

      return {
        fruits: updatedFruits,
        score,
        gameOver
      };
    });
  }

  render() {
    const { basketX, fruits, score, gameOver, started } = this.state;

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
            onClick={() => this.setState({ started: true })}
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
}
