import React, { useEffect, useState } from 'react'
import axios from 'axios'
import CardProps from '../Components/CardProps'

function Card() {
    const [data, setData] = useState([{
        "name" : "",
        "status" : "",
        "species" : "",
        "origin" :{
            "name" : ""
        }

    }])

    useEffect(() => {
        axios.get('https://rickandmortyapi.com/api/character')
        .then(function (response){
            console.log(response.data.results);
            setData(response.data.results)
        })
        .catch(function (error){
            alert(error.message)
        })
    }, [])

  return (
    <>
        <div className="title1">
            <h1>The Rick and Morty API</h1>
        </div>
        <div className="w-100">
            <div className="w-1140 d-flex col-gap row-gap">
                {
                    data.map((el) => {
                        return <CardProps 
                            src={el.image}
                            fname={el.name}
                            status={el.status}
                            firstseen={el.species}
                            lastseen={el.origin.name}
                        />
                    })
                }
            </div>
        </div>
    </>
  )
}

export default Card