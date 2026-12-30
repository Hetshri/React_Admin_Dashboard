import { useState } from "react";

function UpdateUser() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        setLoading(true);
        setEmail("");

        const updateUser = {
            email: email
        };

        fetch("https://jsonplaceholder.typicode.com/users/1", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updateUser)
        })
        .then(response => {
            if(!response.ok) {
                throw new Error("Failed to update user");
            }
            return response.json();
        })
        .then(data => {
            setMessage("Email updated successfully: " + data.email);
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
            <h2>Update User Email</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Enter new email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Updating..." : "Update Email"}
                </button>
            </form>

            <p>{message}</p>
        </div>
    );
}

export default UpdateUser;