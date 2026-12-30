import { useState } from "react";

function RegistrationForm() {
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        
        if(name === "") {
            alert("Name is required!");
            return;
        }

        if(email === "") {
            alert("Email is required!");
            return;
        }

        if(!email.includes("@")) {
            alert("Please enter a valid email!");
            return;
        }
        alert("Form submitted successfully!");
    }
    
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />

                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />
                <button type="submit">Register</button>
            </form>

            <h3>Name: {name}</h3>
            <h3>Email: {email}</h3>
        </div>
    );
}

export default RegistrationForm;