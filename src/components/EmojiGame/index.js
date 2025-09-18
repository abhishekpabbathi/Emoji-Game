/* EmojiCard
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
import './index.css'
import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'

class EmojiGame extends Component {
  state = {clickedImages: [], topScore: 0, score: 0, isGameOver: false}

  handleClick = id => {
    const {clickedImages, topScore, score} = this.state
    const {emojisList} = this.props

    if (clickedImages.includes(id)) {
      this.setState({isGameOver: true, topScore: Math.max(score, topScore)})
    } else {
      const updatedClickedImages = [...clickedImages, id]
      const newScore = score + 1

      if (updatedClickedImages.length === emojisList.length) {
        this.setState({
          isGameOver: true,
          clickedImages: updatedClickedImages,
          score: newScore,
          topScore: Math.max(newScore, topScore),
        })
      } else {
        this.setState({clickedImages: updatedClickedImages, score: newScore})
      }
    }
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return [...emojisList].sort(() => Math.random() - 0.5)
  }

  resetGame = () => {
    this.setState({clickedImages: [], score: 0, isGameOver: false})
  }

  render() {
  const {score, topScore, isGameOver} = this.state;
  const {emojisList} = this.props;
    const shuffledEmojisList = this.shuffledEmojisList()

    return (
      <div className="bg-container">
        <NavBar score={score} topScore={topScore} isGameOver={isGameOver} />
        <div className="images-container">
          {isGameOver ? (
            <WinOrLoseCard
              className="ifWin"
              score={score}
              totalScore={this.props.emojisList.length}
              resetGame={this.resetGame}
            />
          ) : (
            <ul className="ul-emojisList">
              {shuffledEmojisList.map(eachEmoji => (
                <EmojiCard
                  key={eachEmoji.id}
                  eachEmoji={eachEmoji}
                  handleClick={this.handleClick}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}
export default EmojiGame
