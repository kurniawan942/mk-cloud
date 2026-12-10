
import { useEffect, useState } from "react";
import api from "../services/api";

function ServerForm({ editingServer, setEditingServer, loadServers }) {
  const initialForm = {
    name: "",
    provider: "",
    region: "",
    os: "",
    cpu: "",
    ram: "",
    storage: "",
    status: "Running",
  };

  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingServer) {
      setForm({
        name: editingServer.name,
        provider: editingServer.provider,
        region: editingServer.region,
        os: editingServer.os,
        cpu: editingServer.cpu,
        ram: editingServer.ram,
        storage: editingServer.storage,
        status: editingServer.status,
      });
    } else {
      setForm(initialForm);
    }
  }, [editingServer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const save = async (e) => {
    e.preventDefault();

    const data = {
      ...form,
      cpu: Number(form.cpu),
      ram: Number(form.ram),
      storage: Number(form.storage),
    };

    try {
      if (editingServer) {
        await api.put(`/servers/${editingServer.id}`, data);
      } else {
        await api.post("/servers", data);
      }

      await loadServers();
      setForm(initialForm);
      setEditingServer(null);
      alert("Data server berhasil disimpan");
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan data server");
    }
  };

  const cancelEdit = () => {
    setForm(initialForm);
    setEditingServer(null);
  };

  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5 className="mb-0">
          {editingServer ? "Edit Server" : "Tambah Server"}
        </h5>
      </div>

      <div className="card-body">
        <form onSubmit={save}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Nama Server</label>
              <input
                className="form-control"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Cloud Provider</label>
              <input
                className="form-control"
                name="provider"
                value={form.provider}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Region</label>
              <input
                className="form-control"
                name="region"
                value={form.region}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Operating System</label>
              <input
                className="form-control"
                name="os"
                value={form.os}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">CPU (Core)</label>
              <input
                type="number"
                min="1"
                className="form-control"
                name="cpu"
                value={form.cpu}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">RAM (GB)</label>
              <input
                type="number"
                min="1"
                className="form-control"
                name="ram"
                value={form.ram}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Storage (GB)</label>
              <input
                type="number"
                min="1"
                className="form-control"
                name="storage"
                value={form.storage}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                name="status"
                value={form.status}
                onChange={handleChange}
                required
              >
                <option value="Running">Running</option>
                <option value="Stopped">Stopped</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>

          <button className="btn btn-primary me-2" type="submit">
            {editingServer ? "Update Server" : "Save Server"}
          </button>

          {editingServer && (
            <button
              className="btn btn-secondary"
              type="button"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default ServerForm;
