
import React from 'react';
import { Routes } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';
import { Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Landing from './pages/Landing'
import { useState } from 'react';




function App(){

      const [users,setusers] = useState(
          [
              {
                  username: "John",
                  password:"098"
              },
              {
                username:"Govind",
                password:"123"
              }
          ]
      )

  return(
    <div>
  <BrowserRouter>

  
  <Routes>
    <Route path="/" element={<Login users={users} setusers={setusers}  />} />
    <Route path="/Signup" element={<Signup users={users} setusers={setusers}/>} />
    <Route path="/Landing" element={<Landing/>}/>
  </Routes>
  </BrowserRouter>
  </div>
  )
}


export default App;
