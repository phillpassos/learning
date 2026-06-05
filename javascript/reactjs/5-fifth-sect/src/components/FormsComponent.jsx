import formsComponentCss from './FormsComponent.module.css'
import React, { useState } from 'react'

class User {



  // I can create a customHook to accept instead the variable, accept an object on the setX
  // Example: setUserObject({name})
  // Then, inside the hook I change the property and update the state with the new value


  
  constructor(obj = {}){
    this.name = obj.name ?? "";
    this.email = obj.email ?? "";
  }
}

const FormsComponent = ({user}) => {

  // Data management
  const [name, setName] = useState(user ? user.name : "");
  const [email, setEmail] = useState(user ? user.email : "");
  const [bio, setBio] = useState(user ? user.bio : "");
  const [role, setRole] = useState(user ? user.role : "");

  const [userObject, setUserObject] = useState(new User);

  const handleName = (e) => {
    console.log(e.target.value);
    setName(e.target.value);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    
    console.log('Send data', name, email, bio, role)
    setName("");
    setEmail("");
    setBio("");
    setRole("");
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name: ({name})</label>
          {/* Simple example */}
          <input onChange={handleName} value={name} type="text" name='name' placeholder='Type your name'/>
        </div>
        {/* Label around input - Prefer this approach */}
        <label>
          <span>Email</span>
          {/* mostly used */}
          <input onChange={(e)=>{setEmail(e.target.value)}} value={email} type='email' name='email' placeholder='Type your email'/>
        </label>
        <label>
          <span>BIo</span>
          <textarea name="bio" placeholder='Type your Bio' value={bio} onChange={(e)=>setBio(e.target.value)}/>
        </label>
        <label>
          <span>Role on the system</span>
          <select name="role" onChange={(e)=>{setRole(e.target.value)}} value={role}>
            <option value="user">User</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <input type="submit" value='Send'/>
      </form>




      <div>
        <h1>Class testing</h1>
        <div>
          <label htmlFor="name">Name: ({userObject.name})</label>
          {/* Simple example */}
          <input onChange={(e)=>setUserObject({...userObject, name:e.target.value})} value={userObject.name} type="text" name='name' placeholder='Type your name'/>
        </div>
        {/* Label around input - Prefer this approach */}
        <label>
          <span>Email</span>
          {/* mostly used */}
          <input onChange={(e)=>setUserObject({...userObject, email:e.target.value})} value={userObject.email} type='email' name='email' placeholder='Type your email'/>
        </label>
        <input type="submit" value='Send'/>
      </div>
    </div>
  )
}

export default FormsComponent