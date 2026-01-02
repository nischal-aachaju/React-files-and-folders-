import React, { useState } from 'react'

const App = () => {
  const [Val, setVal] = useState("")
  // console.log(Val)
 
  return (
    <div>
      <form onSubmit={(e) => {
        e.preventDefault()
        console.log("submit", Val);
        setVal("")
        
      }

      } >
        <input
          value={Val} onChange={(e) => {
            setVal(e.target.value)
          }} type="text" placeholder='Enter Name' />
        <button> Submit</button>
      </form>
      
    </div>
  )
}

export default App
