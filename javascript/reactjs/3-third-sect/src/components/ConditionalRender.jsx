import { useState } from "react"

const ConditionalRender = () => {
  const [x] = useState(true);
  const [name, setName] = useState("My_name")

  const setNewName = ()=>{
    setName("Jhon")
  }

  return (
    <div>
      <h1>Will be shown?</h1>
      
      {/** Boolean */}
      {x && <p>Shown if x is TRUE</p>}
      {!x && <p>Shown if x is FALSE</p>}

      {/** Ternary */}
      {name === "My_name" ? (
        <div>Name is My_name</div>
      ) : (
        <div>Name IS NOT My_name</div>
      )}

      <div>Name is: {name}</div>

      <button onClick={setNewName}>Set new Name</button>
    </div>
  )
}

export default ConditionalRender