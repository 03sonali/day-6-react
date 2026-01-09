import React, { useEffect, useState } from 'react'

function Task2() {
    const [photo, setPhoto] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/photos')
        .then((res) => {
            return res.json();
        })

        .then((data) => {
            console.log(data)
            setPhoto(data)
        })
    })
  return (
    <div>
        {photo.map((el) => (
            <img
            key={el.id}
            src={el.url}
            alt={el.title}
            width={100}
            />
        ))}
    </div>
  )
}

export default Task2