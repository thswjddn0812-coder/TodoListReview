interface TodoListProps {
  array: string[];
  delete: (index: number) => void;
}
const TodoList = (props: TodoListProps) => {
  return (
    <div className="flex flex-col gap-2.5">
      {props.array.length === 0 ? (
        <p>할 일이 없습니다</p>
      ) : (
        <ul>
          {props.array.map((v, i) => (
            <li key={i}>
              {v}
              <button className="ml-1 border-1" key={i} onClick={(v) => props.delete(i)}>
                삭제
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TodoList;
