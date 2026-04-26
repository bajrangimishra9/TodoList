import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import "./App.css";
import { v4 as uuidv4 } from "uuid";
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setShowFinished] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const todoString = localStorage.getItem("todos");
    if (todoString) {
      setTodos(JSON.parse(todoString));
    }
  }, []);

  const saveToLS = (newTodos) => {
    localStorage.setItem("todos", JSON.stringify(newTodos));
  };

  const handleAdd = () => {
    if (todo.trim().length <= 3) return;

    let newTodos;

    if (editId) {
      newTodos = todos.map((item) =>
        item.id === editId ? { ...item, todo: todo.trim() } : item
      );
      setEditId(null);
    } else {
      newTodos = [
        ...todos,
        {
          id: uuidv4(),
          todo: todo.trim(),
          isCompleted: false,
        },
      ];
    }

    setTodos(newTodos);
    saveToLS(newTodos);
    setTodo("");
  };

  const handleEdit = (id) => {
    const selectedTodo = todos.find((item) => item.id === id);
    if (!selectedTodo) return;

    setTodo(selectedTodo.todo);
    setEditId(id);
  };

  const handleDelete = (id) => {
    const newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
    saveToLS(newTodos);

    if (editId === id) {
      setTodo("");
      setEditId(null);
    }
  };

  const handleCheckbox = (id) => {
    const newTodos = todos.map((item) =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    );

    setTodos(newTodos);
    saveToLS(newTodos);
  };

  const handleCancelEdit = () => {
    setTodo("");
    setEditId(null);
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-slate-200 px-4 py-8">
        <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              iTask
            </h1>
            <p className="text-gray-500 mt-2">
              Manage your todos smartly at one place
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-4 md:p-5 shadow-sm border">
            <h2 className="text-lg font-bold mb-4 text-gray-800">
              {editId ? "Update Todo" : "Add a Todo"}
            </h2>

            <div className="flex flex-col md:flex-row gap-3">
              <input
                onChange={(e) => setTodo(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAdd();
                }}
                value={todo}
                type="text"
                placeholder="Write your task here..."
                className="flex-1 bg-white border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black transition"
              />

              <button
                disabled={todo.trim().length <= 3}
                onClick={handleAdd}
                className="bg-black disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-800 transition"
              >
                {editId ? "Update" : "Save"}
              </button>

              {editId && (
                <button
                  onClick={handleCancelEdit}
                  className="bg-gray-200 text-gray-800 px-6 py-3 rounded-xl font-bold hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between mt-6 mb-4">
            <h2 className="text-xl font-bold text-gray-900">Your Todos</h2>

            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input
                onChange={() => setShowFinished(!showFinished)}
                type="checkbox"
                checked={showFinished}
                className="accent-black w-4 h-4"
              />
              Show Finished
            </label>
          </div>

          <div className="space-y-3">
            {todos.length === 0 && (
              <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed">
                <p className="text-gray-500 text-lg">No todos to display</p>
                <p className="text-gray-400 text-sm mt-1">
                  Add your first task above
                </p>
              </div>
            )}

            {todos.map((item) => {
              return (
                (showFinished || !item.isCompleted) && (
                  <div
                    key={item.id}
                    className={`flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition ${
                      editId === item.id ? "ring-2 ring-blue-500" : ""
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <input
                        name={item.id}
                        onChange={() => handleCheckbox(item.id)}
                        type="checkbox"
                        checked={item.isCompleted}
                        className="accent-black w-5 h-5"
                      />

                      <div
                        className={`text-gray-800 font-medium ${
                          item.isCompleted ? "line-through text-gray-400" : ""
                        }`}
                      >
                        {item.todo}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item.id)}
                        className="bg-blue-600 text-white w-10 h-10 rounded-xl hover:bg-blue-700 flex items-center justify-center transition"
                      >
                        <FaEdit />
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="bg-red-600 text-white w-10 h-10 rounded-xl hover:bg-red-700 flex items-center justify-center transition"
                      >
                        <AiFillDelete />
                      </button>
                    </div>
                  </div>
                )
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;