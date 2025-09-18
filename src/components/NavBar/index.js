// NavBar Write your code here.
import './index.css'

const NavBar = props => {
  const {score, topScore, isGameOver} = props
  return (
    <div className="top-section-container">
      <div className="logo-Title-container">
        <img
          className="emoji logo"
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
        />
        <h1 className="logo-heading">Emoji Game</h1>
      </div>

      {!isGameOver && (
        <div className="sore-topScore-container">
          <p>Score: {score}</p>
          <p>Top Score: {topScore}</p>
        </div>
      )}
    </div>
  )
}
export default NavBar
