import useCounter from "./hooks/userCounter";

function Counterr() {
    const { count, increase, decrease } = useCounter();

    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={increase}>Increase</button>
            <button onClick={decrease}>Decrease</button>
        </div>
    );
}

export default Counterr;