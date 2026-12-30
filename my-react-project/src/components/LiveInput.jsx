import { useState } from "react";

function LiveInput() {
    const [name, setName] = useState("");

    return(
        <div>
            <input 
            type="text"
            onChange={(event) => setName(event.target.value)}/>
            <h2>Hello, { name }!</h2>
        </div>
    );
}

export default LiveInput;