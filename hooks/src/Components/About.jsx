import React, { useState } from 'react'

function About() {
    const [bgColor, setBgColor] = useState('white')
  return (
    <div style={{backgroundColor: bgColor, height:'100vh', textAlign:'center',paddingTop:'10px'}}>
        <h2>Background Color : {bgColor}</h2>
        <button onClick={()=>setBgColor('red')}>Make Red</button>
    </div>
  )
}

export default About