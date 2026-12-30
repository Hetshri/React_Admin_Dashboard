
import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// 1 to 8
import Welcome1 from './components/Welcome1';
import Student from './components/Student';
import Counter from './components/Counter';
import Greeting from './components/Greeting';
import ClickExample from './components/ClickExample';
import LiveInput from './components/LiveInput';
import SubmitForm from './components/SubmitForm';
import LoginStatus from './components/LoginStatus';
import StudentList from './components/StudentList';
import NameForm from './components/NameForm';
import RegistrationForm from './components/RegistrationForm';
import Welcome from './components/Welcome';
import CounterEffect from './components/CounterEffect';

// 9
import { BrowserRouter, Routes, Route, Link } from 'react-router';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

// 10
import UserList from './components/UserList';
import AddUser from './components/AddUser';
import UpdateUser from './components/UpdateUser';
import DeleteUser from './components/DeleteUser';

// 11
import UserContext from './context/UserContext';
import Profile from './Profile';

// 12
import Counterr from './Counterr';

// 13
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import EmployeeContext from './context/EmployeeContext';
import { getEmployees } from './services/employeeApi';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';

function App() {
    const [employees, setEmployees] = useState(() => {
        const savedEmployees = localStorage.getItem("employees");

        return savedEmployees ? JSON.parse(savedEmployees) : [
            {
                id: 1,
                name: "Alex",
                email: "alex@gmail.com",
                department: "IT",
                status: "Active"
            },
            {
                id: 2,
                name: "Sarah",
                email: "sarah@gmail.com",
                department: "HR",
                status: "Active"
            },
            {
                id: 3,
                name: "John",
                email: "john@gmail.com",
                department: "Marketing",
                status: "Inactive"
            },
            {
                id: 4,
                name: "Emma",
                email: "emma@gmail.com",
                department: "Finance",
                status: "Active"
            }
        ];
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [editingEmployee, setEditingEmployee] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");

    const [currentPage, setCurrentPage] = useState(1);
    const employeesPerPage = 5;

    // Save employees to Local Storage
    useEffect(() => {
        localStorage.setItem("employees", JSON.stringify(employees));
    }, [employees]);

    // Fetch employees from API
    useEffect(() => {
        const fetchEmployees = async () => {
            const savedEmployees = localStorage.getItem("employees");

            if (savedEmployees) {
                return;
            }

            try {
                setLoading(true);
                setError("");

                const data = await getEmployees();

                const formattedEmployees = data.map(employee => ({
                    id: employee.id,
                    name: employee.name,
                    email: employee.email,
                    department: employee.company.name,
                    status: "Active"
                }));

                setEmployees(formattedEmployees);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchEmployees();
    }, []);

    // Reset pagination when search or filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, departmentFilter, statusFilter]);

    // Add employee
    const addEmployee = (newEmployee) => {
        setEmployees(prevEmployees => [...prevEmployees, newEmployee]);
    };

    // Update employee
    const updateEmployee = (updatedEmployee) => {
        if (updatedEmployee === null) {
            setEditingEmployee(null);
            return;
        }

        setEmployees(prevEmployees =>
            prevEmployees.map(employee =>
                employee.id === updatedEmployee.id
                    ? updatedEmployee
                    : employee
            )
        );

        setEditingEmployee(null);
    };

    // Delete employee
    const deleteEmployee = (employeeId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (confirmDelete) {
            setEmployees(prevEmployees =>
                prevEmployees.filter(employee =>
                    employee.id !== employeeId
                )
            );
        }
    };

    // Search and filtering
    const filterEmployees = employees.filter(employee => {
        const matchesSearch =
            employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            employee.department.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesDepartment =
            departmentFilter === "All" ||
            employee.department === departmentFilter;

        const matchesStatus =
            statusFilter === "All" ||
            employee.status === statusFilter;

        return matchesSearch && matchesDepartment && matchesStatus;
    });

    // Pagination
    const totalPages = Math.ceil(filterEmployees.length / employeesPerPage);

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const startIndex = (currentPage - 1) * employeesPerPage;

    const currentEmployees = filterEmployees.slice(
        startIndex,
        startIndex + employeesPerPage
    );

    return (
        <BrowserRouter>
            <EmployeeContext.Provider value={{
                employees,
                currentEmployees,
                addEmployee,
                updateEmployee,
                deleteEmployee,
                editingEmployee,
                setEditingEmployee,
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
                error,
                setSearchTerm
            }}>
                <div className="app">
                    <Sidebar />

                    <div className="main-content">
                        <Header />

                        <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/employees" element={<Employees />} />

                            {/* Previous React Router practice pages */}
                            <Route path="/home" element={<Home />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/contact" element={<Contact />} />
                        </Routes>
                    </div>
                </div>
            </EmployeeContext.Provider>
        </BrowserRouter>
    );
}

export default App;