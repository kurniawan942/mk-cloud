
import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import TaskForm from "../components/TaskForm";
import TaskTable from "../components/TaskTable";
import api from "../services/api";

function Dashboard() {
  const [servers, setServers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadServers = async () => {
    try {
      const response = await api.get("/servers");
      setServers(response.data);
    } catch (error) {
      console.error("Gagal mengambil data server:", error);
    }
  };

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Gagal mengambil data task:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServers();
    loadTasks();
  }, []);

  return (
    <div>
      <h2 className="mb-4">Dashboard Management Server</h2>

      {/* Statistik Server */}
      <div className="row g-3">
        <DashboardCard
          title="Total Server"
          value={servers.length}
          color="primary"
        />

        <DashboardCard
          title="Running"
          value={0}
          color="success"
        />

        <DashboardCard
          title="Stopped"
          value={0}
          color="danger"
        />

        <DashboardCard
          title="Maintenance"
          value={0}
          color="warning"
        />
      </div>

      {/* Form Tambah Task */}
      <TaskForm loadTasks={loadTasks} />

      {/* Daftar Task */}
      <TaskTable
        tasks={tasks}
        loading={loading}
        loadTasks={loadTasks}
      />
    </div>
  );
}

export default Dashboard;
