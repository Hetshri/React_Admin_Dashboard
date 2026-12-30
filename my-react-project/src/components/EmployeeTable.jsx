import useEmployees from "../hooks/useEmployees";

function EmployeeTable() {

    const {
        currentEmployees,
        setEditingEmployee,
        deleteEmployee
    } = useEmployees();

    return (
        <div className="employee-section">
            <h2>Employee Management</h2>

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {currentEmployees.map(employee => (
                        <tr key={employee.id}>
                            <td>{employee.name}</td>
                            <td>{employee.email}</td>
                            <td>{employee.department}</td>
                            <td>
                                <span className={`status-badge ${employee.status.toLowerCase()}`}>
                                    {employee.status}
                                </span>
                            </td>
                            <td>
                                <button 
                                    className="edit-btn" 
                                    onClick={() => setEditingEmployee(employee)}
                                >
                                    Edit
                                </button>
                                <button 
                                    className="delete-btn" 
                                    onClick={() => deleteEmployee(employee.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeTable;