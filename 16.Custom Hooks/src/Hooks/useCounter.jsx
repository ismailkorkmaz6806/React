import React, { useState } from 'react'
//!Hooks oluşturduk appjsxte çağırdık
function useCounter() {

    const [count, setCount] = useState(0);

    const arttır = () => {
        setCount(count + 1);
    }

    const azalt = () => {
        setCount(count - 1);
    }
    return { count, arttır, azalt }
}

export default useCounter