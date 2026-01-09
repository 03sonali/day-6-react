import React, { useContext } from 'react'
import { data, data1 } from './Home'

const Home2 = () => {
    const name = useContext(data)
    const lastname = useContext(data1)

    return(
        <h1> My name is {name} {lastname}</h1>
    )
}

export default Home2