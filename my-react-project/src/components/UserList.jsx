import { useState, useEffect } from "react";

function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => {
                if(!response.ok) {
                    throw new Error("Failed to fetch users");
                }
                return response.json();
            })
            .then(data => {
                setUsers(data);
                setLoading(false);
            });
    }, []);

    if(loading) {
        return <p>Loading...</p>;
    }

    if(error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div>
            <h2>User List</h2>

            {users.map(user => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    );
}

export default UserList;