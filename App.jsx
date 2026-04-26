import React, { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (editIndex !== null) {
      const updated = [...todos];
      updated[editIndex].text = input;
      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([...todos, { text: input, completed: false }]);
    }

    setInput("");
  };

  const handleEdit = (index) => {
    setInput(todos[index].text);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>TODO App</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          type="text"
          placeholder="Enter a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button style={styles.addBtn} type="submit">
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </form>

      <ul style={styles.list}>
        {todos.map((todo, index) => (
          <li key={index} style={styles.listItem}>
            <span
              onClick={() => toggleComplete(index)}
              style={{
                ...styles.text,
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "#888" : "#000"
              }}
            >
              {todo.text}
            </span>

            <div>
              <button
                style={styles.editBtn}
                onClick={() => handleEdit(index)}
              >
                Edit
              </button>
              <button
                style={styles.deleteBtn}
                onClick={() => handleDelete(index)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    fontFamily: "Arial"
  },
  title: {
    textAlign: "center"
  },
  form: {
    display: "flex",
    gap: "10px"
  },
  input: {
    flex: 1,
    padding: "8px"
  },
  addBtn: {
    padding: "8px 12px",
    cursor: "pointer",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "4px"
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px"
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
    alignItems: "center"
  },
  text: {
    cursor: "pointer"
  },
  editBtn: {
    marginRight: "5px",
    padding: "5px 8px",
    background: "#ffc107",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },
  deleteBtn: {
    padding: "5px 8px",
    background: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  }
};