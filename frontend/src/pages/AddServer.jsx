
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import ServerForm from "../components/ServerForm";

function AddServer() {
  const [editingServer, setEditingServer] = useState(null);
  const navigate = useNavigate();

  const handleSuccess = async () => {
    navigate("/servers");
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Tambah Server</h2>

        <Link to="/servers" className="btn btn-secondary">
          Kembali
        </Link>
      </div>

      <ServerForm
        editingServer={editingServer}
        setEditingServer={setEditingServer}
        loadServers={handleSuccess}
      />
    </div>
  );
}

export default AddServer;
