import React from 'react'

function Home() {
    const fullname = ["Sonali", "Tapaniya", "abc"];
    const biodata = [1, 22, "female",...fullname];
    console.log(biodata);
  return (
    <div>Home</div>
  )
}

export default Home