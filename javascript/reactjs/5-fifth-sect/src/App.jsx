import './App.css'
import FormsComponent from '@/components/FormsComponent'

function App() {

  return (
    <div className='justify'>
      <h2>Forms</h2>
      <FormsComponent user={{name: 'Thats a name sent from APP', email: 'Thats_a_valid@email.com'}}></FormsComponent>
    </div>
  )
}

export default App
