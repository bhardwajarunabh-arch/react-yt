import React, { useState } from 'react'

const App = () => {

  // const [num, setNum] = useState({user:'Sarthak',age:20})
  // const [num, setNum] = useState([10,20,30])
  // const [num, setNum] = useState({user:'Rishi',age:17})
  const [num, setNum] = useState(10)


  const btnClicked = () => {
  //  setNum(20)
  // console.log(num.user);
  // const newNum = {...num};
  // newNum.user = 'Aman'
  // newNum.age = 29
  // console.log(newNum.user);

  // setNum(newNum)

  // const newNum = [...num]
  // newNum.push(99)
  
  // setNum(newNum)

  // setNum(prev=>({...prev,age:50}))

  setNum(prev => (prev + 1))
  setNum(prev => (prev + 1))
  setNum(prev => (prev + 1))

  }

  return (
    <div>
      {/* <h1>{num.user}, {num.age}</h1> */}
      <h1>{num}</h1>
      {/* <h1>{num.user}, {num.age}</h1> */}
      <button onClick={btnClicked}>click</button>
    </div>
  )
}

export default App