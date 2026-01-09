import React, { useState } from 'react'

function Card() {
    const [count, setCount] = useState(0);
    const [data, setData] = useState("Welcome");

    const btnclick = () => {
        if ( count % 2 == 0){
            setData("Good Morning");
        }else {
            setData("Good Evening");
        }
        setCount(count + 1);
    }
  return (
    <div>
        <div>{data}</div>
        <div className="btn">
            <button onClick={btnclick}>Submit</button>
        </div>
        <div>{count}</div>
    </div>
  )
}

export default Card