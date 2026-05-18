import { useState } from "react"

function App() {

  const [newItem, setNewItem] = useState("");
  const [todos, setTodos] = useState([]);

  function handleSubmit(e) {
    e.preventDefault()

    setTodos(currentTodos => {
      return [...currentTodos, { id: crypto.randomUUID(), title: newItem, completed: false },]
    })
    setNewItem("");
  };

  function checked(id, completed) {
    setTodos(currentTodos => {
      return currentTodos.map(todo => {
        if (todo.id === id) {
          return { ...todo, completed };
        }
        return todo;
      })
    })
  };

  function deleteTodo(id) {
    setTodos(currentTodos => {
      const remove = currentTodos.filter(todo => todo.id !== id);
      return remove;
    })
  }

  return (
    <>
    <form action="/" onSubmit={handleSubmit} className="new-item-form">
      <div className="form-row">
        <label htmlFor="item">New Item</label>
        <input value={newItem} onChange={(e => setNewItem(e.target.value))} type="text" id="item"/>
      </div>
      <button className="btn">Add</button>
    </form>
      <h1 className="header">Todo List</h1>
      <ul className="list">
        {todos.length === 0 && "No todos. Try adding some."}
        {todos.map(todo => {
          return (
        <li key={todo.id}>
          <label htmlFor="check">
            <input type="checkbox" checked={ todo.completed } onChange={e => checked(todo.id, e.target.checked)}/> {todo.title}
          </label>
          <button className="btn btn danger" onClick={() => deleteTodo(todo.id)}>Delete</button>
        </li> )
        })}
      </ul>
      </>
    )
}

export default App