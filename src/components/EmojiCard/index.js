//  EmokiCardWrite your code here.
import './index.css'

const EmojiCard = props => {
  const {eachEmoji, handleClick} = props
  const {id, emojiName, emojiUrl} = eachEmoji

  return (
    <li className="card-container">
      <div className="each-image-container">
        <button
          type="button"
          className="button"
          onClick={() => handleClick(id)}
        >
          <img className="each-image" alt={emojiName} src={emojiUrl} />
        </button>
      </div>
    </li>
  )
}

export default EmojiCard
