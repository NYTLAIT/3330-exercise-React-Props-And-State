import { useState } from "react";

function Counter(prop) {
    const { value, increment, decrement } = prop

    return (
        <div className="Counter">
            <h1>{value}</h1>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
        </div>
    )
}

export default Counter;