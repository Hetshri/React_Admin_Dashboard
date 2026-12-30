import { useState } from "react";

function Greeting() {
    const [name, setName] = useState("Guest");

    return(
        <div>
            <h1>Hello, { name }!</h1>
            <button onClick={() => setName("Hetshri")}>
                Change name
            </button>
        </div>
    );
}

export default Greeting;