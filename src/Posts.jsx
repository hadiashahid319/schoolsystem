import axios from "axios";
import { useEffect, useState } from "react";

export default function Posts(){
    let [todo,settodo]=useState([]);
    useEffect(()=>{axios.get(`https://jsonplaceholder.typicode.com/todos`)
        .then((res)=>settodo(res.data));
        axios.post(`https://jsonplaceholder.typicode.com/todos`),{
            userId:"2",
            id:"001",
            title:"react basics",
            completed:"pending"
        }
    })

    return(
        <>
        <ul>
         {todo.map((todo) => (
          <li>
            <h1>{todo.id}</h1>
            <h1>{todo.title}</h1>
            <h1>{todo.completed ? "completed":"pending"}</h1>
          </li>
        ))}
        </ul>
        </>
    );
}
