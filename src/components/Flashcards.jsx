import { useState } from 'react'
import Markdown from './Markdown'
import Progress from './Progress'

function Flashcards({ cards }) {
  const [position, setPosition] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const card = cards[position]
  const isLast = position === cards.length - 1

  function goTo(newPosition) {
    setPosition(newPosition)
    setShowAnswer(false)
  }

  return (
    <>
      <Progress name="Cardul" position={position + 1} total={cards.length} />

      {/* Cu key, cardul următor apare direct cu întrebarea, fără rotire înapoi. */}
      <div
        key={position}
        className={showAnswer ? 'flashcard flipped' : 'flashcard'}
        aria-live="polite"
      >
        <div className="flashcard-face" inert={showAnswer}>
          <Markdown>{card.question}</Markdown>
        </div>
        <div className="flashcard-face flashcard-back" inert={!showAnswer}>
          <Markdown>{card.question}</Markdown>
          <Markdown>{card.answer}</Markdown>
        </div>
      </div>

      <div className="actions">
        <button
          type="button"
          onClick={() => goTo(position - 1)}
          disabled={position === 0}
        >
          Înapoi
        </button>
        {showAnswer ? (
          <button
            type="button"
            className="primary"
            onClick={() => goTo(isLast ? 0 : position + 1)}
          >
            {isLast ? 'Ia-le de la capăt' : 'Următorul card'}
          </button>
        ) : (
          <button
            type="button"
            className="primary"
            onClick={() => setShowAnswer(true)}
          >
            Arată răspunsul
          </button>
        )}
      </div>
    </>
  )
}

export default Flashcards
