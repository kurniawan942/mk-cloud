
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import ServerForm from "../components/ServerForm";
import api from "../services/api";

function EditServer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [server, setServer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadServer = async () => {
      try {
        const response = await api.get("/servers");

        const selectedServer = response.data.find(
          (item) => String(item.id) === String(id)
        );

        if (!selectedServer) {
          alert("Data server tidak ditemukan");
          navigate("/servers");
          return;
        }

        setServer(selectedServer);
      } catch (error) {
        console.error("Gagal mengambil data server:", error);
        alert("Gagal mengambil data server");
        navigate("/servers");
      } finally {
        setLoading(false);
      }
    };

    loadServer();
  }, [id, navigate]);

  const handleSuccess = () => {
    navigate("/servers");
  };

  if (loading) {
    return <h4>Memuat data server...</h4>;
  }

  if (!server) {
    return null;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Edit Server</h2>

        <Link to="/servers" className="btn btn-secondary">
          Kembali
        </Link>
      </div>

      <ServerForm
        editingServer={server}
        setEditingServer={setServer}
        loadServers={handleSuccess}
      />
    </div>
  );
}

export default EditServer;
