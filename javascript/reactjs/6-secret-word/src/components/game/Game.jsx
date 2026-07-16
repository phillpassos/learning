import './Game.css'
import React, { useState, useRef, useEffect } from 'react'

const Game = ({
  verifyCharacter,
  pickedWord,
  pickedCategory,
  letters,
  guessedLetters,
  wrongLetters,
  guesses,
  score
}) => {

  const [letter, setLetter] = useState("");
  const letterInputRef = useRef()

  const handleSubmit = (e) => {
    e.preventDefault();

    verifyCharacter(letter);

    setLetter("");
    letterInputRef.current.focus();
  }

  useEffect(()=>{
    letterInputRef.current.focus();
  }, [])

  return (
    <div className="game">
      <p className="points">
        <span>Pontuação: {score}</span>
      </p>
      <h1>Advinhe a palavra</h1>
      <h3 className="tip">
        Dica sobre a palavra:
        <span> {pickedCategory}</span>
      </h3>
      <p>Você ainda tem {guesses} tentativa{guesses === 1 ? '' : 's'}</p>
      <div className="word-container">
        {letters.map((letter, i) => (
          guessedLetters.includes(letter) ?
            (<span key={i} className='letter flex-center'>{letter}</span>) :
            (<span key={i} className='blank-square'> </span>)
        ))}
      </div>
      <div className="letter-container">
        <p>Tente adivinhar uma letra da palavra</p>
        <form onSubmit={handleSubmit} className='flex-center'>
          <input 
            onChange={e => setLetter(e.target.value)}
            value={letter}
            ref={letterInputRef}
            autoComplete='off' 
            type="text" 
            name='letter' 
            maxLength={1} 
            required 
          />
          <button>Jogar!</button>
        </form>
      </div>
      <div className="wrong-letters-container">
        <p>Letras já utilizadas:</p>
        {wrongLetters.map((letter, i) => (
          <span key={i}>{letter}, </span>
        ))}
      </div>
    </div>
  )
}

export default Game