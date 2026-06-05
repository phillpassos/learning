import '@/App.css'

import { useCallback, useEffect, useState } from 'react'

import wordsList from '@/data/words'

import StartScreen from '@/components/StartScreen'
import Game from '@/components/game/Game'
import GameOver from '@/components/game-over/GameOver'


const stages = [
  {id: 1, name: "start"},
  {id: 2, name: "game"},
  {id: 3, name: "end"}
]

function App() {
  const MAX_GUESSES = 3;

  const [gameStage, setGameStage] = useState(stages[0].name)
  const [words] =  useState(wordsList);

  const [pickedWord, setPickedWord] = useState("");
  const [pickedCategory, setPickedCategory] = useState("");
  const [letters, setLetters] = useState([]);

  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongLetters, setWrongLetters] = useState([]);
  const [guesses, setGuesses] = useState(MAX_GUESSES);
  const [score, setScore] = useState(0);

  const pickWordAndCategory = useCallback(() => {
    const categories = Object.keys(words)
    const category = categories[Math.floor(Math.random() * Object.keys(categories).length)];
    const word = words[category][Math.floor(Math.random() * words[category].length)];

    return {word, category};
  }, [words])

  const startGame = useCallback(() => {
    clearLetterStates();
    const {word, category} = pickWordAndCategory();

    let wordLetters = word.toLowerCase().split("");

    setPickedWord(word);
    setPickedCategory(category);
    setLetters(wordLetters);

    setGameStage(stages[1].name);
  }, [pickWordAndCategory])

  const verifyCharacter = (l) => {
    const normalizedLetter = l.toLowerCase();

    if(guessedLetters.includes(normalizedLetter) || wrongLetters.includes(normalizedLetter)) {
      return
    }

    if(letters.includes(normalizedLetter)){
      setGuessedLetters(actualGuessedLetters => [...actualGuessedLetters, normalizedLetter]);
    }
    else {
      setWrongLetters(actualWrongLetters => [...actualWrongLetters, normalizedLetter]);
      setGuesses(actualGuesses => actualGuesses-1)    
    }
  }

  const clearLetterStates = () => {
    setGuessedLetters([]);
    setWrongLetters([]);
  }
  
  const retry = () => {
    setScore(0);
    setGuesses(MAX_GUESSES);
    setGameStage(stages[0].name);
  }

  useEffect(() => {
    if(guesses <= 0) {
      setGameStage(stages[2].name);
      clearLetterStates();
    }
  }, [guesses]);

  useEffect(()=>{
    const uniqueLetters = [... new Set(letters)];
    if(uniqueLetters.length && guessedLetters.length === uniqueLetters.length) {
      console.log(score, guessedLetters, uniqueLetters);
      
      setScore(actualScore => actualScore + 100);

      startGame();
    }
  }, [guessedLetters, letters])

  return (
    <div className='app'>
      {gameStage === "start" && <StartScreen startGame={startGame}/>}
      {gameStage === "game" && (
        <Game 
          verifyCharacter={verifyCharacter}
          pickedWord={pickedWord}
          pickedCategory={pickedCategory}
          letters={letters}
          guessedLetters={guessedLetters}
          wrongLetters={wrongLetters}
          guesses={guesses}
          score={score}
        />
      )}
      {gameStage === "end" && 
        <GameOver 
          retry={retry} 
          score={score}
        />
      }
    </div>
  )
}

export default App
