import React, { useEffect, useState } from "react";


function Task5() {
    const [album, setAlbum] = useState([]);
    
      useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/albums")
          .then((res) => {
            return res.json();
          })
    
          .then((data) => {
            console.log(data);
            setAlbum(data);
          });
      });
  return (
    <div>
        <table border={2}>
        <tr>
          <th>User Id</th>
          <th>Id</th>
          <th>Title</th>
        </tr>
        {album.map((el) => (
          <tr>
            <td>{el.userId}</td>
            <td>{el.id}</td>
            <td>{el.title}</td>
          </tr>
        ))}
      </table>
    </div>
  )
}

export default Task5