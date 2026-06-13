import { useState } from "react";

function CountNumber() {
    const [number, setNumber] = useState(0);

    return (
        <div>
            <button onClick={() => setNumber(number + 1)}>
                Increment
            </button>
            <p>Count: {number}</p>
        </div>
    );
}

export default CountNumber;