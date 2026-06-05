import '@/App.css'
import ImagesComponent from '@/components/ImagesComponent'
import ManageData from '@/components/ManageData'
import ListRendering from '@/components/ListRendering'
import ConditionalRender from '@/components/ConditionalRender'
import PropsComponent from '@/components/PropsComponent'
import MultiPropsComponent from './components/MultiPropsComponent'
import ChildrenPropComponent from './components/ChildrenPropComponent'
import ExecuteFunctionComponent from './components/ExecuteFunctionComponent'
import StateLiftingComponent from './components/StateLiftingComponent'
import StateLiftingChangeMessageComponent from './components/StateLiftingChangeMessageComponent'
import { useState } from 'react'

function App() {

  const [message, setMessage] = useState("");
  const handleMessage = (msg)=>{
    setMessage(msg)
  }

  const parentFunction = ()=>{
    console.log("Event from children")
  }

  return (
    <>
      <ImagesComponent></ImagesComponent>
      <ManageData></ManageData>
      <ListRendering></ListRendering>
      <ConditionalRender />
      <PropsComponent name="Thats a prop" />
      <MultiPropsComponent age={10} name="Another you" />

      <ChildrenPropComponent>
        <p>Content of the children prop from parent</p>
      </ChildrenPropComponent>

      <ExecuteFunctionComponent myFunction={parentFunction} ></ExecuteFunctionComponent>

      <StateLiftingComponent message={message}></StateLiftingComponent>
      <StateLiftingChangeMessageComponent handleMessage={handleMessage}></StateLiftingChangeMessageComponent>
    </>
  )
}

export default App
