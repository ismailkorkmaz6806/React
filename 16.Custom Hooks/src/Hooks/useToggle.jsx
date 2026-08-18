import React, { useState } from 'react'

function useToggle() {

    const [open, setopen] = useState(false);

    const change = () => {
        setopen(!open);
    }
    return { open, change }
}

export default useToggle