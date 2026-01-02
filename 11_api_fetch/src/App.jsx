import React, { useState } from 'react'
import axios from 'axios'
const App = () => {
  const [Data, setData] = useState([])
  const getData=async ()=>{
  const promises=await axios.get("https://picsum.photos/v2/list ")
  setData(promises.data)
  
}
  return (
    <div>
    <button className='bg-blue-400 border-2  rounded h-10 w-20 m-10 text-white' onClick={getData}>Images</button>
    {
      Data.map((e,idx)=>{
        return(
          <h3>hrllo {e.author}{idx}</h3>
        )
      })
    }
    </div>
  )
}

export default App
