import React, { useEffect, useState } from "react";

function Task3() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        return res.json();
      })

      .then((data) => {
        console.log(data);
        setPosts(data);
      });
  });
  return (
    <div>
      <table border={2}>
        <tr>
          <th>Id</th>
          <th>Title</th>
          <th>Body</th>
        </tr>
        {posts.map((el) => (
          <tr>
            <td>{el.id}</td>
            <td>{el.title}</td>
            <td>{el.body}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}

export default Task3;
