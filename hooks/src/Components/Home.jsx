import React, { useState } from 'react'

function Home() {
    const [text, setText] = useState("Hello")
  return (
    <div>
        <h2>Change Text : {text}</h2>
        <button onClick={()=>setText('How Are You??')}>Change Text</button>
    </div>
  )
}

export default Home