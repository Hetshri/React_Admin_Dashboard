import { use, useEffect } from "react";

function Welcome() {
    useEffect(() => {
        console.log("Welcome to React!");
    }, []);

    return (
        <div>
            <h1>My React App</h1>
        </div>
    );
}

export default Welcome;