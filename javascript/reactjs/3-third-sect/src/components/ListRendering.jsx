import React, { useState } from 'react'

const ListRendering = () => {
  const [listing] = useState(["name1", "name2", "name3"])
  const [users, setUsers] = useState([
    {id:1, name:"user1",},
    {id:2, name:"user2",},
    {id:3, name:"user3",},
    {id:4, name:"user4"},
  ])

  const deleteRandom = () => {
    const randomNumber = Math.floor(Math.random() * 4);

    setUsers(prevUsers => {
      return prevUsers.filter(user => randomNumber !== user.id);
    })
  }

  return (
    <div>
      <ul>
        {listing.map((item, key)=>(
          // avoid using the key because while rendering multiple list you may end up with similar ids within the render
          // OR editing the list might mess up with the list index
          <li key={key}>{item}</li>
        ))}
      </ul>
      <ul>
        {users.map((user)=>(
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
      <button onClick={deleteRandom}>Delete random</button>
    </div>
  )
}

export default ListRendering