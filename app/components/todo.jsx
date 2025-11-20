"use client";

import { useState, useEffect } from "react"

export default function todo() {
  const [todo, setTodo] = useState({})
  useEffect(async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    const result = await response.json();
    setTodo(result)
  },[]);
  return (
    <div>
      <h1>client fetching</h1>
      <h2>{todo.title}</h2>
    </div>
  )
}