import { memo, useCallback, useRef, useState } from "react";

const TodoList = memo(function TodoList({ todos, onToggle }) {
  const renders = useRef(0);
  renders.current += 1;
  return (
    <div>
      <ul className="plain-list">
        {todos.map((t) => (
          <li
            key={t.id}
            onClick={() => onToggle(t.id)}
            style={{ textDecoration: t.done ? "line-through" : "none", cursor: "pointer" }}
          >
            {t.text}
          </li>
        ))}
      </ul>
      <p>List rendered <strong>{renders.current}</strong> time(s)</p>
    </div>
  );
});

function Q24_TodoMemo() {
  const [todos, setTodos] = useState([{ id: 1, text: "Learn React", done: false }]);
  const [text, setText] = useState("");

  const toggle = useCallback((id) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }, []);

  const add = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, done: false }]);
    setText("");
  };

  return (
    <div>
      <form onSubmit={add} className="simple-form">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New todo" />
        <button className="btn" type="submit">Add</button>
      </form>
      <TodoList todos={todos} onToggle={toggle} />
    </div>
  );
}

export default Q24_TodoMemo;