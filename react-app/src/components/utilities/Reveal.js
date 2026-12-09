import React from "react"

import useReveal from "./useReveal"

const Reveal = ({ as: Tag = "div", delay = 0, className, children }) => {
    const [ref, visible] = useReveal()
    const classes = ["reveal", visible && "is-visible", className].filter(Boolean).join(" ")
    const style = delay ? { "--reveal-delay": `${delay}s` } : undefined

    return <Tag ref={ref} className={classes} style={style}>{children}</Tag>
}

export default Reveal
