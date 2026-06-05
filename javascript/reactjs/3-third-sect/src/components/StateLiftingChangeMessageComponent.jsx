import React from 'react'

const StateLiftingChangeMessageComponent = ({handleMessage}) => {
  const messages = ["Hi", "Hello", "Hilow"]

  return (
    <div>
      <button onClick={()=>handleMessage(messages[0])}>Change message to 1</button>
      <button onClick={()=>handleMessage(messages[1])}>Change message to 2</button>
      <button onClick={()=>handleMessage(messages[2])}>Change message to 3</button>
    </div>
  )
}

export default StateLiftingChangeMessageComponent