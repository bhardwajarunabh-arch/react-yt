// import React, { useState } from 'react'

// const App = () => {

//   const [num, setNum] = useState(0)
//   const [userName, setUsername] = useState('Sarthak')
//   const [users, setUsers] = useState([10,20,30])

//   function changeNum(){
//     setNum(30)
//     setUsername('Aman')
//     setUsers([30,40,50])
//   }

//   return (
//     <div>
//       <h1>Value of num is {num} <br /> {users} <br /> value of user is {userName}</h1>
//       <button onClick={changeNum}>Click</button>
//     </div>
//   )
// }

// export default App


import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(0)

  function increaseNum() {
    setNum(num + 1)
  }
  function decreaseNum() {
    setNum(num - 1)
  }
  function jump5Num() {
    setNum(num + 5)
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={increaseNum}>Increase</button>
      <button onClick={decreaseNum}>Decrease</button>
      <button onClick={jump5Num}>Increase by 5</button>
    </div>
  )
}

export default App