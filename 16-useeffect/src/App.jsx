import React, { useEffect } from 'react'
import { useState } from 'react';

const App = () => {

  // function random(){
  //   const a = Math.random()
  //   console.log(a);
  // }

  // random()

  // const [num, setNum] = useState(0)
  // const [num2, setNum2] = useState(100)

  // useEffect(function(){
  //   console.log('use effect is running... ');
  // }, [num])

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function aChanging(){
    console.log('A ki value change ho gyi');
  }

  function bChanging(){
    console.log('B ki value change ho gyi');
  }

  useEffect(function(){
    // aChanging()
    aChanging()
    // console.log('use effect is running...');
  }, [a])
  
  useEffect(function(){
    // aChanging()
    bChanging()
    // console.log('use effect is running...');
  }, [b])

  return (
    <div>
      {/* <h1>num {num}</h1>
      <h1>num2 {num2}</h1>

      <button 
      onMouseEnter={() => {
        setNum(num + 1)
      }}
      onMouseLeave={()=>{
        setNum2(num2 + 10)
      }}
      >
        Hover
      </button> */}

      <h1>A is {a}</h1>
      <h1>B is {b}</h1>
      <button
      onClick={()=>{
        setA(a+1)
      }}
      >Change A</button>
      <button
      onClick={()=>{
        setB(b-1)
      }}
      >Change B</button>
    </div>
  )
}

export default App