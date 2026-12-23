import Login from "./Components/Login";
import { useState } from 'react';
import Register from "./Components/Register";
import './App.css'

//Programming

//class: (java, C#, Python, scrpting language)
//data members
//member functions

//UI Progrmming

//react component:
//  state
//  javascript functions
//  event handlers
//  react hooks
//  rendering logic


function App() {
  //state
  //event handling logic
  //rendering logic

  const [users, setUsers] = useState<any[]>([]);

  return (
    <>
          <Register users={users} setUsers={setUsers} />
          <Login users={users} />
    </>
  )
}

export default App
