import { useState, useEffect } from "react";
import useEmployees from "../hooks/useEmployees";

function EmployeeForm() {
    const {
        employees,
        addEmployee,
        editingEmployee,
        setEditingEmployee,
        updateEmployee
    } = useEmployees();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [department, setDepartment] = useState("IT");

    useEffect(() => {
        if(editingEmployee) {
            setName(editingEmployee.name);
            setEmail(editingEmployee.email);
            setDepartment(editingEmployee.department);
        } else {
            setName("");
            setEmail("");
            setDepartment("IT");
        }
    }, [editingEmployee]);

    const handleSubmit = (event) => {
        event.preventDefault();

        if(!name.trim() || !email.trim()) {
            alert("Please fill all fields!");
            return;
        }

        if(name.trim().length < 3) {
            alert("Name must contain at least 3 characters!");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailPattern.test(email)) {
            alert("Please enter a valid email address!");
            return;
        }
        
        // Duplicate-email validation
        const duplicateEmail = employees.some(employee =>
            employee.email.trim().toLocaleLowerCase() === email.trim().toLocaleLowerCase() &&
            (!editingEmployee || employee.id !== editingEmployee?.id)
        );

        if(duplicateEmail) {
            alert("This email address is already registered!");
            return;
        }

        if(editingEmployee) {
            const updatedEmployee = {
                ...editingEmployee,
                name,
                email,
                department
            };

        updateEmployee(updatedEmployee);
        } else {
            const newEmployee = {
                id: Date.now(),
                name,
                email,
                department,
                status: "Active"
            };

            addEmployee(newEmployee);
        }

        setName("");
        setEmail("");
        setDepartment("IT");
    };

    return (
        <div className="employee-form">
            <h2>{editingEmployee ? "Edit Employee" : "Add New Employee"}</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter employee name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />

                <input
                    type="email"
                    placeholder="Enter employee email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />

                <select 
                    value={department}
                    onChange={(event) => setDepartment(event.target.value)}
                >
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                </select>

                <button type="submit">
                    {editingEmployee ? "Update Employee" : "Add Employee"}
                </button>

                {editingEmployee && (
                    <button type="button" onClick={() => {
                        setName("");
                        setEmail("");
                        setDepartment("IT");
                        setEditingEmployee(null);
                    }}>
                        Cancel
                    </button>
                )}
            </form>
        </div>
    );
}

export default EmployeeForm;