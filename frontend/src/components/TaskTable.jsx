
import { useState } from "react";
import api from "../services/api";

function TaskTable({ tasks, loading, loadTasks }) {
  const [editingTask, setEditingTask] = useState(null);

  const deleteTask = async (id) => {
    if (!window.confirm("Yakin ingin menghapus task ini?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      await loadTasks();
      alert("Task berhasil dihapus!");
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus task!");
    }
  };

  const updateTask = async () => {
    if (!editingTask.title.trim()) {
      alert("Title tidak boleh kosong!");
      return;
    }

    try {
      await api.put(`/tasks/${editingTask.id}`, {
        title: editingTask.title,
        description: editingTask.description,
      });

      setEditingTask(null);
      await loadTasks();
      alert("Task berhasil diperbarui!");
    } catch (error) {
      console.error(error);
      alert("Gagal memperbarui task!");
    }
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5 className="mb-0">Task List</h5>
      </div>

      <div className="card-body">
        {loading ? (
          <p>Memuat data...</p>
        ) : tasks.length === 0 ? (
          <p>Belum ada task.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-bordered table-striped">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.id}</td>

                    <td>
                      {editingTask?.id === task.id ? (
                        <input
                          type="text"
                          className="form-control"
                          value={editingTask.title}
                          onChange={(e) =>
                            setEditingTask({
                              ...editingTask,
                              title: e.target.value,
                            })
                          }
                        />
                      ) : (
                        task.title
                      )}
                    </td>

                    <td>
                      {editingTask?.id === task.id ? (
                        <textarea
                          className="form-control"
                          value={editingTask.description || ""}
                          onChange={(e) =>
                            setEditingTask({
                              ...editingTask,
                              description: e.target.value,
                            })
                          }
                        />
                      ) : (
                        task.description || "-"
                      )}
                    </td>

                    {/* Status sengaja dikosongkan */}
                    <td></td>

                    <td>
                      {editingTask?.id === task.id ? (
                        <>
                          <button
                            className="btn btn-success btn-sm me-1"
                            onClick={updateTask}
                          >
                            Simpan
                          </button>

                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => setEditingTask(null)}
                          >
                            Batal
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="btn btn-warning btn-sm me-1"
                            onClick={() => setEditingTask({ ...task })}
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteTask(task.id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskTable;
