import './GameOver.css'

const GameOver = ({retry, score}) => {
  return (
    <div>
      <div>Fim de jogo</div>
      <h2>Sua pontuação foi: <span>{score}</span></h2>
      <button onClick={retry}>Resetar jogo</button>
    </div>
  )
}

export default GameOver