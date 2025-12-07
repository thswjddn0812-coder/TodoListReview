"use client";
import CounterDisplay from "@/components/CounterDisplay";
import TodoList from "@/components/TodoList";
import { useState } from "react";

export default function Home() {
  const [count, SetCount] = useState(0);
  const [todoList, SetTodolist] = useState(["코딩 공부", "운동하기", "책읽기"]);
  const [newTodo, setNewTodo] = useState("");
  const plus = () => {
    SetCount((prev) => prev + 1);
  };
  const deleteTodo = (index: number) => {
    return SetTodolist((v) => v.filter((x, i) => i != index));
  };
  return (
    <div>
      <CounterDisplay num={count} func={plus}></CounterDisplay>
      <TodoList array={todoList} delete={deleteTodo} />
      <input type="text" placeholder="추가할 일을 입력하세요" onChange={(v) => setNewTodo(v.target.value)} value={newTodo} />
      <button
        onClick={() => {
          SetTodolist((prev) => [...prev, newTodo]);
          setNewTodo("");
        }}
      >
        추가
      </button>
    </div>
  );
}
