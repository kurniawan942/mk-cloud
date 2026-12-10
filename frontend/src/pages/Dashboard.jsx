import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import ServerForm from "../components/ServerForm";
import ServerTable from "../components/ServerTable";
import api from "../services/api";

function Dashboard() {
  const [servers, setServers] = useState([]);
  const [editingServer, setEditingServer] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadServers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/servers");
      setServers(response.data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServers();
  }, []);

  return (
    <div>
      <h2 className="mb-4">Dashboard Management Server</h2>

      <div className="row g-3">
        <DashboardCard
          title="Total Server"
          value={servers.length}
          color="primary"
        />

        <DashboardCard
          title="Running"
          value={servers.filter(server => server.status === "Running").length}
          color="success"
        />

        <DashboardCard
          title="Stopped"
          value={servers.filter(server => server.status === "Stopped").length}
          color="danger"
        />

        <DashboardCard
          title="Maintenance"
          value={servers.filter(server => server.status === "Maintenance").length}
          color="warning"
        />
      </div>

      <ServerForm
        editingServer={editingServer}
        setEditingServer={setEditingServer}
        loadServers={loadServers}
      />

      <ServerTable
        servers={servers}
        loading={loading}
        onEdit={setEditingServer}
        loadServers={loadServers}
      />
    </div>
  );
}

export default Dashboard;

