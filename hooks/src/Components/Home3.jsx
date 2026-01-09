import React, { useState } from 'react'

function Home3() {
    const [multiplication, setMultiplication] = useState(1)
  return (
    <div>
        <h2>Multiplication with 2 : {multiplication}</h2>
        <button onClick={()=>setMultiplication(multiplication * 2)}>Multiply</button>
    </div>
  )
}

export default Home3