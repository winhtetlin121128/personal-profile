import React from 'react'
import { useEffect } from 'react'

const disableClick = () => {
    useEffect(() => {
        document.addEventListener("contextmenu", handlecontextmenu)
        return() => {
            document.removeEventListener("contextmenu", handlecontextmenu)
        }
    })

    const handlecontextmenu = (e) => {
        e.preventDefault();
    }
}

export default disableClick