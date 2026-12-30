import { useState, useEffect } from "react";


function CounterEffect() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Count: ", count);
    }, [count]);

    return (
        <div>
            <button onClick={() => setCount(count + 1)}>increase</button>
            <h2>{ count }</h2>
        </div>
    );
}

export default CounterEffect;