
const servers = [
  {
    id: 1,
    name: "VM-Web-01",
    provider: "AWS",
    region: "Singapore",
    cpu: 2,
    ram: "4 GB",
    storage: "50 GB",
    status: "Running"
  },
  {
    id: 2,
    name: "VM-App-01",
    provider: "Azure",
    region: "Jakarta",
    cpu: 4,
    ram: "8 GB",
    storage: "100 GB",
    status: "Running"
  },
  {
    id: 3,
    name: "VM-DB-01",
    provider: "Google Cloud",
    region: "Tokyo",
    cpu: 8,
    ram: "16 GB",
    storage: "500 GB",
    status: "Stopped"
  },
  {
    id: 4,
    name: "VM-Backup",
    provider: "Oracle Cloud",
    region: "Seoul",
    cpu: 2,
    ram: "4 GB",
    storage: "250 GB",
    status: "Maintenance"
  }
];

function badge(status) {
  if (status === "Running") {
    return "success";
  }

  if (status === "Stopped") {
    return "danger";
  }

  return "warning";
}

function ServerTable() {
  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5>Server List</h5>
      </div>

      <div className="card-body table-responsive">
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th>Server</th>
              <th>Provider</th>
              <th>Region</th>
              <th>CPU</th>
              <th>RAM</th>
              <th>Storage</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {servers.map(server => (
              <tr key={server.id}>
                <td>{server.name}</td>
                <td>{server.provider}</td>
                <td>{server.region}</td>
                <td>{server.cpu}</td>
                <td>{server.ram}</td>
                <td>{server.storage}</td>

                <td>
                  <span className={`badge bg-${badge(server.status)}`}>
                    {server.status}
                  </span>
                </td>

                <td>
                  <button className="btn btn-sm btn-warning me-2">
                    Edit
                  </button>

                  <button className="btn btn-sm btn-danger">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ServerTable;
