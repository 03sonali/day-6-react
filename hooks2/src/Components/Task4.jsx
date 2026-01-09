import React, { useEffect, useState } from "react";

function Task4() {
  const [commet, setComment] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments")
      .then((res) => {
        return res.json();
      })

      .then((data) => {
        console.log(data);
        setComment(data);
      });
  });
  return (
    <div>
      <table border={2}>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Email</th>
          <th>Body</th>
        </tr>
        {commet.map((el) => (
          <tr>
            <td>{el.id}</td>
            <td>{el.name}</td>
            <td>{el.email}</td>
            <td>{el.body}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}

export default Task4;
