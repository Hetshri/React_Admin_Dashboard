import { useState } from "react";

function DeleteUser() {
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [userId, setUserId] = useState("");

    const handleDelete = (event) => {
        event.preventDefault();

        if(!userId) {
            setMessage("Please enter a User ID");
            return;
        }

        setLoading(true);
        setMessage("");

        fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
            method: "DELETE"
        })
        .then(response => {
            if(!response.ok) {
                throw new Error("Failed to delete user");
            }

            setMessage("User deleted successfully!");
            setUserId("");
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
            <h2>Delete User</h2>

            <form onSubmit={handleDelete}>
                <input
                    type="number"
                    placeholder="Enter User ID"
                    value={userId}
                    onChange={(event) => setUserId(event.target.value)}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Deleting..." : "Delete User"}
                </button>
            </form>

            <p>{message}</p>
        </div>
    );
}

export default DeleteUser;