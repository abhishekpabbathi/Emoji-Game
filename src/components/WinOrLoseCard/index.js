import './index.css'

const WinOrLoseCard = props => {
  const {resetGame, totalScore, score} = props
  const isWon = score === totalScore
  return (
    <div className="win-lose-container">
      <div className="head-para">
        <h1 className="head">{isWon ? 'You Won' : 'You Lose'}</h1>
        <p className="head">Best Score</p>
        <p className="score">
          {score}/{totalScore}
        </p>
        <button className="play-again-button" onClick={resetGame}>
          Play Again
        </button>
      </div>
      <img
        alt="win or lose"
        className="win-lose-image"
        src={
          isWon
            ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
        }
      />
    </div>
  )
}
export default WinOrLoseCard
