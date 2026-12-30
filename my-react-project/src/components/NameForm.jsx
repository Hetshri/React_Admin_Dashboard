import { useState } from "react";

function NameForm() {
    const [name, setName] = useState("");

    return(
        <div>
            <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}/>
            <h2>Hello, {name}!</h2>
        </div>
    );
}

export default NameForm;