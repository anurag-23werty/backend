import React from "react"
import axios from "axios"
import { useState } from "react";
import { use } from "react";
function App(){
  let [username,setUsername]=useState(null)
  let [age,setAge] = useState(null)
  let [city,setCity] = useState(null)
  async function getRes(){
  //   const res = await fetch("http://localhost:8000/")
  //   let data = res.json()
  //  data
  //  .then((e)=>{
  //     console.log(e);
  //   })
  //   .catch((e)=>{
  //     console.log(e);
  //   })
  axios.post("http://localhost:8000/",{
    username,
    age,
    city
  })
  .then((e)=>{
    console.log(e.data);
  })
  .catch((e)=>{
    console.log(e);
  })
  }
  return (
    <div>
      <input type="text" placeholder="username" value={username} onChange={(e)=>setUsername(e.target.value)} />
      <input type="text" placeholder="age" value={age} onChange={(e)=>setAge(e.target.value)}/>
      <input type="text" placeholder="city" value={city} onChange={(e)=>setCity(e.target.value)}/>
      <button onClick={()=>getRes()}> SEND</button>

    </div>
  )
    

  
}
export default App