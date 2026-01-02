import React, { useState } from 'react'

const App = () => {
  const [num, setnum] = useState(10)
  const hello=()=>{
    setnum(prev=>(prev+1)) 
    setnum(prev=>(prev+1)) //batch handeling
  }
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={hello} >click</button>
    </div>
  )
}

export default App
