import { useState } from "react";

function ClickExample() {
    const [message, setMessage] = useState("Welcome");

    return(
        <div>
            <h1>{ message }!</h1>
            <button onClick={() => setMessage("Button Clicked")}>
                Click Me
            </button>
        </div>
    );
}

export default ClickExample;