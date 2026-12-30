
import useEmployees from "../hooks/useEmployees";
import SummaryCard from "../components/SummaryCard";

function Dashboard() {
    const { employees, loading, error } = useEmployees();

    const totalEmployees = employees.length;

    const activeEmployees = employees.filter(
        employee => employee.status === "Active"
    ).length;

    const totalDepartments = new Set(
        employees.map(employee => employee.department)
    ).size;

    return (
        <div>
            <h2>Welcome to the Dashboard!</h2>

            {loading && <p>Loading...</p>}

            {error && (
                <p className="error-message">{error}</p>
            )}

            <div className="summary-container">
                <SummaryCard
                    title="Total Employees"
                    value={totalEmployees}
                />

                <SummaryCard
                    title="Active Employees"
                    value={activeEmployees}
                />

                <SummaryCard
                    title="Departments"
                    value={totalDepartments}
                />
            </div>
        </div>
    );
}

export default Dashboard;