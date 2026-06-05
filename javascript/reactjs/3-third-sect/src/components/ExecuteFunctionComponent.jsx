import React from 'react'

const ExecuteFunctionComponent = ({myFunction}) => {
  return (
    <div>
      <button onClick={myFunction}>Ececute function from parent</button>
    </div>
  )
}

export default ExecuteFunctionComponent