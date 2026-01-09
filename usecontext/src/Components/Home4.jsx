import React, { useState } from 'react'

function Home4() {
    const [count, setCount] = useState(22);

    const data1 = () => {
        const newData = count + 3;
        setCount(newData);
    }

    const data2 = () => {
        const newData2 = count + 1;
        setCount(newData2);
    }
  return (
    <div>
        <h2>My age is : {count}</h2>
        <button onClick={data1}>+3</button>
        <button onClick={data2}>+1</button>

        {/* <button onClick={()=> setCount(count + 3)}>+3</button>
        <button onClick={()=> setCount(count + 1)}>+1</button> */}

    </div>
  )
}

export default Home4