import React from 'react'
import { useSelector } from 'react-redux'

function AllList() {
    const data = useSelector(state => state.toDo)
    console.log(data);
  return (
    <div>
        {
            data.list.map((el) => {
                return <h2>{el}</h2>
            })
        }
    </div>
  )
}

export default AllList