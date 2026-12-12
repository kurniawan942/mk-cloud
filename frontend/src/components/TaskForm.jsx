
import { useState } from "react";
import api from "../services/api";

function TaskForm({ loadTasks }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await api.post("/tasks", {
        title: form.title,
        description: form.description,
      });

      setForm({ title: "", description: "" });
      await loadTasks();

      alert("Task berhasil ditambahkan!");
    } catch (error) {
      console.error(error);
      alert("Gagal menambahkan task!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5 className="mb-0">Tambah Task</h5>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Masukkan title"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Masukkan description"
              rows="4"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? "Menyimpan..." : "Simpan Task"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
