import { useEffect, useState } from 'react'

const BLANKO_STRINGS = [
  'the fat cats',
  'larger frogs',
  'banana cakes',
  'unsw vs usyd',
  'french toast',
  'hawaii pizza',
  'barack obama',
]

function createBlankoRound() {
  const answer = BLANKO_STRINGS[Math.floor(Math.random() * BLANKO_STRINGS.length)]
  const letters = answer.split('')
  const fillableIndexes = letters
    .map((character, index) => (character === ' ' ? null : index))
    .filter((index) => index !== null)
  const hiddenIndexes = []

  while (hiddenIndexes.length < 3) {
    const candidateIndex =
      fillableIndexes[Math.floor(Math.random() * fillableIndexes.length)]

    if (!hiddenIndexes.includes(candidateIndex)) {
      hiddenIndexes.push(candidateIndex)
    }
  }

  return {
    answer,
    hiddenIndexes,
    guesses: Object.fromEntries(hiddenIndexes.map((index) => [index, ''])),
  }
}

export default function Blanko({ onWin }) {
  const [round, setRound] = useState(() => createBlankoRound())
  const [hasWon, setHasWon] = useState(false)

  function resetRound() {
    setRound(createBlankoRound())
    setHasWon(false)
  }

  function handleGuessChange(index, value) {
    const nextCharacter = value.slice(-1)

    setRound((currentRound) => {
      const nextGuesses = {
        ...currentRound.guesses,
        [index]: nextCharacter,
      }

      const nextRound = {
        ...currentRound,
        guesses: nextGuesses,
      }

      const allFilled = currentRound.hiddenIndexes.every(
        (hiddenIndex) => nextGuesses[hiddenIndex] !== ''
      )

      if (!allFilled) {
        return nextRound
      }

      const isCorrect = currentRound.hiddenIndexes.every(
        (hiddenIndex) =>
          nextGuesses[hiddenIndex].toLowerCase() ===
          currentRound.answer[hiddenIndex].toLowerCase()
      )

      if (!isCorrect) {
        return nextRound
      }

      setHasWon(true)

      return nextRound
    })
  }

  useEffect(() => {
    if (!hasWon) {
      return
    }

    window.setTimeout(() => {
      alert('Correct!')
      onWin()
      resetRound()
    }, 0)
  }, [hasWon, onWin])

  return (
    <section className="page-panel blanko-panel" aria-label="Blanko game">
      <div className="blanko-row">
        {round.answer.split('').map((character, index) => {
          const isHidden = round.hiddenIndexes.includes(index)

          return (
            <div key={`${round.answer}-${index}`} className="blanko-cell">
              {isHidden ? (
                <input
                  type="text"
                  value={round.guesses[index]}
                  onChange={(event) => handleGuessChange(index, event.target.value)}
                  className="blanko-input"
                  maxLength={1}
                  aria-label={`Blanko letter ${index + 1}`}
                />
              ) : (
                <span className="blanko-character">{character}</span>
              )}
            </div>
          )
        })}
      </div>

      <button type="button" className="blanko-reset" onClick={resetRound}>
        Reset
      </button>
    </section>
  )
}
