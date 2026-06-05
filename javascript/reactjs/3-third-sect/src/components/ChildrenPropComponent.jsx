import React from 'react'

const ChildrenPropComponent = ({children}) => {
  return (
    <div>
      <h2>Content from parent</h2>
      {children}
    </div>
  )
}

export default ChildrenPropComponent