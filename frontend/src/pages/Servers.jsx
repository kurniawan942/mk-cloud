
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ServerTable from "../components/ServerTable";
import api from "../services/api";

function Servers() {
  const [servers, setServers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadServers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/servers");
      setServers(response.data);
    } catch (error) {
      console.error("Gagal mengambil data server:", error);
      alert("Gagal mengambil data server dari Railway");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServers();
  }, []);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manajemen Server</h2>
        <Link to="/servers/add" className="btn btn-primary">
          + Add Server
        </Link>
      </div>

      <ServerTable
        servers={servers}
        loading={loading}
        onEdit={(server) => {
          window.location.href = `/servers/edit/${server.id}`;
        }}
        loadServers={loadServers}
      />
    </div>
  );
}

export default Servers;
