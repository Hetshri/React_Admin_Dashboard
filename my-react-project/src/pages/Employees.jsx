
import useEmployees from "../hooks/useEmployees";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";
import Pagination from "../components/Pagination";

function Employees() {
    const {
        searchTerm,
        setSearchTerm,
        departmentFilter,
        setDepartmentFilter,
        statusFilter,
        setStatusFilter,
        currentPage,
        setCurrentPage,
        totalPages,
        loading,
        error
    } = useEmployees();

    return (
        <div>
            <h2>Manage Employees</h2>

            {loading && <p>Loading...</p>}

            {error && (
                <p className="error-message">{error}</p>
            )}

            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search by name, email or department..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                />
            </div>

            <div className="filter-container">
                <select
                    value={departmentFilter}
                    onChange={(event) => setDepartmentFilter(event.target.value)}
                >
                    <option value="All">All Departments</option>
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                </select>

                <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>

                <button
                    onClick={() => {
                        setSearchTerm("");
                        setDepartmentFilter("All");
                        setStatusFilter("All");
                    }}
                >
                    Clear Filters
                </button>
            </div>

            <EmployeeForm />

            <EmployeeTable />

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </div>
    );
}

export default Employees;