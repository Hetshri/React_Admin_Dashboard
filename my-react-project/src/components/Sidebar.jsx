
import { Link } from "react-router";

function Sidebar() {
    return (
        <div className="sidebar">
            <h2>Admin Panel</h2>

            <nav>
                <ul>
                    <li>
                        <Link to="/">Dashboard</Link>
                    </li>

                    <li>
                        <Link to="/employees">Employees</Link>
                    </li>

                    <li>Departments</li>
                    <li>Settings</li>
                </ul>
            </nav>
        </div>
    );
}

export default Sidebar;
