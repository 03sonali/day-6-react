import React, { useState } from 'react'

function Home3() {
    const [count, setCount] = useState(0);
    const [multiply, setMultiply] = useState(0);

    const multiplication = () => {
        const newCount = count + 1;
        setCount(newCount);
        setMultiply(newCount * newCount);
    }
  return (
    <div>
        <h2>{count}</h2>
        <button onClick={multiplication}>+</button>
        <h2>{multiply}</h2>
    </div>
  )
}

export default Home3