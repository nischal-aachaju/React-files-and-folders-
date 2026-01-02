import React, { useEffect, useState } from 'react'

const App = () => {

const [a, seta] = useState(0)
const [b, setb] = useState(0)

useEffect(() => {
  console.log("useEffect is running (page is changing)");
  
  
},[b] )

  function aChanging(){
    // console.log("A changing");
    setb(b-1)
    
  }
  function bChanging(){
    // console.log("B changing");
    setb(b+1)
  }
  return (
    <div>
      <h1>{a}</h1>
      <h1>{b}</h1>
      <button
        onClick={()=>{
          aChanging()
        }}
      >Change a PREV</button>

      <button
      onClick={()=>{
        bChanging()
      }}>Change b NEXT</button>
      
    </div>
  )
}

export default App








































// import React, { useEffect, useState } from 'react'

// const App = () => {
//   const [Num, setNum] = useState(0)
//   const [Num2, setNum2] = useState(100)
//   useEffect(function(){
//     console.log("useEffect is running");
//   }, [Num2])
//   return (  
//     <div>
//       <h1>{Num}</h1>
//       <h1>{Num2}</h1>
//       <button 
//       onMouseEnter={()=>{
//         setNum(Num+1)
        
//       }}
//       onMouseLeave={()=>{
//         setNum2(Num2+10)
//       }}
      
//       >click</button>
//     </div>
//   )
// }

// export default App
        
