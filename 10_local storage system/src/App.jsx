import React from 'react'

localStorage.setItem('user',"Nischal")  // in application of console in localstorege user nischal is added
// for single variables
const users= localStorage.getItem('user') // accessing data from local storage 
console.log(users)
localStorage.removeItem('user')
console.log(users)
// for objects
const user_data={
  name:'Nischal Shreshta',
  age:18
}
 localStorage.setItem('user',JSON.stringify(user_data))
 const user_data_local_storage=JSON.parse(localStorage.getItem('user'))
 console.log(user_data_local_storage);
 
const App = () => {
  return (
    <div>
      
    </div>
  )
}

export default App
