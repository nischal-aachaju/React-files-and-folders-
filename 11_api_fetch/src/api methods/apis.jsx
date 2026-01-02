import React from 'react'
import axios from 'axios'
const App = () => {
  const api=async ()=>{
    // -----------------method 1 (normal)-------------------
    // const response =await fetch('https://jsonplaceholder.typicode.com/users/')
    // const data= await response.json()
    // console.log(data);
    // -------------- method 2( from axios) -----------------
    const response= await axios.get('https://jsonplaceholder.typicode.com/users/')
    console.log(response.data)
  }

  return (
    <div>
      
      <button onClick={api}>herlo</button>
    </div>
  )
}

export default App
