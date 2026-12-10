
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar bg-dark text-white p-3">
      <h5>Menu</h5>
      <hr />

      <ul className="nav flex-column">
        <li className="nav-item">
          <Link className="nav-link text-white" to="/">
            Dashboard
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/servers">
            Servers
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/servers/add">
            Add Server
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
