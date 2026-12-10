
import api from "../services/api";

function ServerTable({ servers, loading, onEdit, loadServers }) {
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Apakah Anda yakin ingin menghapus server ini?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/servers/${id}`);
      await loadServers();
      alert("Server berhasil dihapus");
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus server");
    }
  };

  if (loading) {
    return (
      <div className="card shadow mt-4">
        <div className="card-body text-center">
          <h5>Loading data server...</h5>
        </div>
      </div>
    );
  }

  if (servers.length === 0) {
    return (
      <div className="card shadow mt-4">
        <div className="card-body text-center">
          <h5>Belum ada data server.</h5>
          <p className="text-muted">
            Silakan tambahkan server baru melalui form di atas.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5 className="mb-0">Server List</h5>
      </div>

      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Server Name</th>
                <th>Provider</th>
                <th>Region</th>
                <th>OS</th>
                <th>CPU</th>
                <th>RAM</th>
                <th>Storage</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {servers.map((server) => (
                <tr key={server.id}>
                  <td>{server.id}</td>
                  <td>{server.name}</td>
                  <td>{server.provider}</td>
                  <td>{server.region}</td>
                  <td>{server.os}</td>
                  <td>{server.cpu} Core</td>
                  <td>{server.ram} GB</td>
                  <td>{server.storage} GB</td>
                  <td>
                    <span
                      className={`badge ${
                        server.status === "Running"
                          ? "bg-success"
                          : server.status === "Stopped"
                          ? "bg-danger"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {server.status}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => onEdit(server)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(server.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ServerTable;
