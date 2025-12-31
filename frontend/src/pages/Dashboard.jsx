import { useEffect, useState } from "react";
import API from "../services/api";
import MainLayout from "../layout/MainLayout";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async (e) => {
    e.preventDefault();
    await API.post("/tasks", { title, description });
    setTitle("");
    setDescription("");
    fetchTasks();
  };

  // Delete task
  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  // Update task
  const updateTask = async (id) => {
    await API.put(`/tasks/${id}`, {
      title: editTitle,
      description: editDescription,
    });
    setEditingId(null);
    fetchTasks();
  };

  return (
    <MainLayout>
      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Dashboard
      </h1>

      {/* Add Task */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Add New Task
        </h2>

        <form onSubmit={addTask}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title (clearly visible)"
            className="w-full p-3 mb-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Task description (optional)"
            className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            rows="3"
          />

          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg">
            Add Task
          </button>
        </form>
      </div>

      {/* Search */}
      <input
        placeholder="Search tasks by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 mb-6 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      {/* Task List */}
      <div className="grid md:grid-cols-2 gap-6">
        {tasks
          .filter((task) =>
            task.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((task) => (
            <div
              key={task._id}
              className="bg-white p-5 rounded-xl shadow-md border"
            >
              {editingId === task._id ? (
                <>
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full p-2 mb-2 border rounded"
                  />

                  <textarea
                    value={editDescription}
                    onChange={(e) =>
                      setEditDescription(e.target.value)
                    }
                    className="w-full p-2 mb-3 border rounded"
                    rows="2"
                  />

                  <div className="flex gap-2">
                    <button
                      onClick={() => updateTask(task._id)}
                      className="bg-green-500 text-white px-4 py-1 rounded"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-gray-400 text-white px-4 py-1 rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {task.title}
                  </h3>

                  <p className="text-gray-600 mt-1">
                    {task.description || "No description provided"}
                  </p>

                  <div className="flex justify-end gap-4 mt-4">
                    <button
                      onClick={() => {
                        setEditingId(task._id);
                        setEditTitle(task.title);
                        setEditDescription(task.description);
                      }}
                      className="text-indigo-600 font-medium hover:underline"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteTask(task._id)}
                      className="text-red-500 font-medium hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
      </div>

      {tasks.length === 0 && (
        <p className="text-center text-gray-500 mt-8">
          No tasks yet. Add your first task 🚀
        </p>
      )}
    </MainLayout>
  );
}
