import React, { createContext } from 'react'
import Home2 from './Home2';


const data = createContext();
const data1 = createContext();

function Home() {
    const name = "Sonali"
    const lastname = "Tapaniya"
  return (
    <div>
        <data.Provider value={name}>
            <data1.Provider value={lastname}>
                <Home2 />
            </data1.Provider>
        </data.Provider>
    </div>
  )
}

export default Home;
export {data, data1}