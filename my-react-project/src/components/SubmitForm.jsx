import { useState } from "react";

function SubmitForm() {
    const [name, setName] = useState("");

    return(
        <div>
            <form onSubmit={(event) => {
                event.preventDefault();
                alert("Welcome, "+ name +"!");
            }}>
                <input
                    type="text"
                    placeholder="Enter your name"
                    onChange={(event) => setName(event.target.value)}
                />
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default SubmitForm;