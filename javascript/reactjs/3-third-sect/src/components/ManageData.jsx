import React, { useState } from 'react'

const ManageData = () => {

  let someData = 20;
  const [number, setNumber] = useState(0);

  return (
    <div>
      <div>
        <p>Value of someData: {someData}</p>
        <button onClick={()=>(someData = 20)}>Change value</button>
      </div>
      <p>Value of number: {number}</p>
      <button onClick={()=>setNumber(30)}>Set number</button>
    </div>
  )
}

export default ManageData