import React, { useState, useEffect } from 'react';


export default ({ ...props }) => {

    const [state, setstate] = useState()

    useEffect(() => {
        const el = document.getElementsByClassName("content-fadable A")[0]
        if (!el) return
        const onScroll = () => setstate(el.scrollTop)
        el.addEventListener("scroll", onScroll)
        return () => el.removeEventListener("scroll", onScroll)
    }, [])

    return (
        <h3>{props.text}</h3>
    )
}