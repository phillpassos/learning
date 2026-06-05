import SimpleStyleComponent from '@/components/SimpleStyleComponent'
import ScopedCssComponent from './components/ScopedCssComponent';
import './App.css'
import { useState } from 'react';

function App() {

  const [n, setN] = useState(undefined);

  return (
    <div className='main'>
      {/**Global */}
      <h1>Adding css to react</h1>

      {/**Component */}
      <SimpleStyleComponent></SimpleStyleComponent>
      <p>App paragraph</p>

      {/** Inline style */}
      <p style={{color: "blue", padding: "25px", borderTop: "2px solid red"}}>Inline css</p>

      {/** Dynamic css */}
      <h2 style={Number(n) < 10 ? {color: 'purple'} : {color: 'pink'}}>This is a dynamic css for n less than 10</h2>
      <h2 style={Number(n) > 10 ? {color: 'purple'} : {color: 'pink'}}>This is a dynamic css for n more than 10</h2>
      <h2 style={n == undefined ? {color: 'red'} : null}>This is a dynamic css for n NaN</h2>
      <h2>{Number(n)}</h2>
      <button onClick={()=>setN(Math.random() * 15)}>Rand</button>


      {/**  CSS Modules (scoped) */}
      <ScopedCssComponent></ScopedCssComponent>
      
    </div>
  )
}

export default App
