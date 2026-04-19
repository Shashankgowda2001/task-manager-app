import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { IconCheck, IconEdit, IconTrash } from "@tabler/icons-react";

export default function Home() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [filter, setFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState<any>(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Pending",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const res = await API.get("/tasks");
        setTasks(res.data);
      } catch {
        localStorage.removeItem("token");
        navigate("/login");
      }
    };
    loadTasks();
  }, []);

  const handleSubmit = async () => {
    if (!form.title || !form.description) {
      alert("All fields are required");
      return;
    }

    if (editTask) {
      const res = await API.put(`/tasks/${editTask._id}`, form);
      setTasks((prev) =>
        prev.map((t) => (t._id === editTask._id ? res.data : t))
      );
    } else {
      const res = await API.post("/tasks", form);
      setTasks((prev) => [...prev, res.data]);
    }

    setShowModal(false);
    setEditTask(null);
    setForm({ title: "", description: "", status: "Pending" });
  };

  const deleteTask = async (id: string) => {
    if (!window.confirm("Are you sure to delete this task?")) return;

    await API.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const toggleStatus = async (task: any) => {
    const res = await API.put(`/tasks/${task._id}`, {
      ...task,
      status: task.status === "Pending" ? "Completed" : "Pending",
    });

    setTasks((prev) =>
      prev.map((t) => (t._id === task._id ? res.data : t))
    );
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const filteredTasks = tasks.filter((t) =>
    filter === "All" ? true : t.status === filter
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-6">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-700">
          Task Manager Application
        </h1>

        <button
          className="bg-red-500 text-white px-4 py-2 rounded"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      <div className="flex justify-between mb-4">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => {
            setEditTask(null);
            setForm({ title: "", description: "", status: "Pending" });
            setShowModal(true);
          }}
        >
          + Add Task
        </button>

        <select
          className="border p-2 rounded"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="grid grid-cols-4 bg-white p-3 font-semibold rounded">
        <div>Title</div>
        <div>Description</div>
        <div>Status</div>
        <div>Actions</div>
      </div>

      {filteredTasks.map((task) => (
        <div
          key={task._id}
          className="grid grid-cols-4 bg-white p-3 mt-2 rounded shadow"
        >
          <div>{task.title}</div>
          <div>{task.description}</div>
          <div>
            <span
              className={`px-2 py-1 rounded text-white ${
                task.status === "Completed"
                  ? "bg-green-500"
                  : "bg-yellow-500"
              }`}
            >
              {task.status}
            </span>
          </div>

            <div className="flex items-center gap-3">
              <IconCheck
                title={task.status === "Completed" ? "Already Completed" : "Mark as Completed"}
                className={`cursor-pointer ${
                  task.status === "Completed" && "text-gray-300 cursor-not-allowed"
                }`}
                onClick={() => {
                  if (task.status !== "Completed") {
                    toggleStatus(task);
                  }
                }}
              />

              <IconEdit
                title="Edit Task"
                className="cursor-pointer hover:scale-110 transition"
                onClick={() => {
                  setEditTask(task);
                  setForm(task);
                  setShowModal(true);
                }}
              />

              <IconTrash
                title="Delete Task"
                className="cursor-pointer hover:scale-110 transition"
                onClick={() => deleteTask(task._id)}
              />
            </div>
          </div>
      ))}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96">
            <h2 className="text-xl font-bold mb-4">
              {editTask ? "Edit Task" : "Add Task"}
            </h2>

            <input
              className="border w-full p-2 mb-3"
              placeholder="Title"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <input
              className="border w-full p-2 mb-3"
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <div className="flex justify-end space-x-2">
              <button
                className="bg-gray-400 px-3 py-1 rounded"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button
                className="bg-blue-600 text-white px-3 py-1 rounded"
                onClick={handleSubmit}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}