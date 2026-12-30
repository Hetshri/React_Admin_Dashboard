import { useState } from "react";

function AddUser() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        setLoading(true);
        setMessage("");

        const newUser = { name, email };

        fetch("https://jsonplaceholder.typicode.com/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newUser)
        })
        .then(response => {
            if(!response.ok) {
                throw new Error("Failed to add user");
            }
            return response.json();
        })
        .then(data => {
            setMessage("User added successfully! ID:"+ data.id);
            setName("");
            setEmail("");
        })
        .catch(error => {
            setMessage(error.message);
        })
        .finally(() => {
            setLoading(false);
        });
    };

    return (
        <div>
            <h2>Add New User</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />
                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Add User"}
                </button>
            </form>

            <p>{message}</p>
        </div>
    );
}

export default AddUser;