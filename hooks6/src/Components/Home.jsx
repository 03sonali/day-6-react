// useCallback: memorizes a function
//  use => when passing function as props

// useMemo: memorizes a value
// use => when heavy calculation needed


import React, { useCallback, useMemo, useState } from 'react'

function Home() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  const sum = (num1, num2) => {
    return parseInt(num1) + parseInt(num2)
  }

  const result = useCallback(()=>{
    return sum(a,b)
  },[a,b])
  console.log(result);

  const total = useMemo(()=>{
    return sum(a,b)
  },[a,b])

  console.log(total);


  return (
    <div>
      <h1>{total}</h1>
      <h1>{result ()}</h1>

      <input type={a} onChange={(e) => setA(e.target.value)} />
      <input type={b} onChange={(e) => setB(e.target.value)} />
    </div>
  )
}

export default Home