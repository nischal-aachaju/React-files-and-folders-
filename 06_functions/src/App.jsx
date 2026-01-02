import React from 'react'

const App = () => {
  const changing=(val)=>{
    console.log(val)
  }
  return (
    <div>
     <div onMouseMove={()=>{
      console.log("hellllllo")
     }}>

     </div>
    </div>
  )
}

export default App

