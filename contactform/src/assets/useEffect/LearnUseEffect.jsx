import { useEffect } from "react";

function LearnUseEffect () {
    const [count,setCount] = useState(0);
    useEffect (() => {
        console.log("Effect Run!");
    }, []);
    return (
        <div>
            <button onClick={() => setCount(count + 1)}>
                {count}
            </button>
        </div>
    )
}