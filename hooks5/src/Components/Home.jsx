import React, { useRef } from 'react'

function Home() {
    const textTag = useRef(null)

    const changeHandler = () => {
        textTag.current.style.color = "Green"
    }
  return (
    <div>
        <h1 ref={textTag}>Welcome!</h1>
        <button onClick={changeHandler}>Change</button>
    </div>
  )
}

export default Home