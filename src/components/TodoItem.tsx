import type { Todo } from "../type/todo";
import { AiOutlineDelete } from "react-icons/ai";

interface TodoItemProps {
  todo: Todo;
  onCompletedChange: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
}
export default function TodoItem({
  todo,
  onDelete,
  onCompletedChange,
}: TodoItemProps) {
  return (
    <div className="flex items-center gap-1">
      <label className="flex items-center gap-2 border rounded-md p-2 border-gray-400 bg-white hover:bg-slate-50 grow">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={(e) => onCompletedChange(todo.id, e.target.checked)}
          className="scale-125 "
        />
        <span className={todo.completed ? "line-through text-gray-400" : " "}>
          {todo.title}
        </span>
      </label>
      <button
        className="p-2 hover:bg-red-500  rounded-3xl cursor-pointer  "
        onClick={() => onDelete(todo.id)}
      >
        <AiOutlineDelete size={22} />
      </button>
    </div>
  );
}
