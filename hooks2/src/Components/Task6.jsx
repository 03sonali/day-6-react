import React, { useEffect, useState } from "react";


function Task6() {
    const [todo, setTodo] = useState([]);
        
          useEffect(() => {
            fetch("https://jsonplaceholder.typicode.com/todos")
              .then((res) => {
                return res.json();
              })
        
              .then((data) => {
                console.log(data);
                setTodo(data);
              });
          });
  return (
    <div>
        <table border={2}>
        <tr>
          <th>User Id</th>
          <th>Id</th>
          <th>Title</th>
          <th>Completed</th>
        </tr>
        {todo.map((el) => (
          <tr>
            <td>{el.userId}</td>
            <td>{el.id}</td>
            <td>{el.title}</td>
            {/* <td>{el.completed.toString()}</td> */}
            <td>{el.completed ? "✅" : "❌"}</td>
          </tr>
        ))}
      </table>
    </div>
  )
}

export default Task6