import React, { useEffect, useRef, useState } from "react"
import { Col, Button } from "react-bootstrap"
import { NavLink } from "react-router-dom"

import Reveal from "../utilities/Reveal"

const ProjectTile = (props) => {

    const [flipped, setFlipped] = useState(false)
    const frontRef = useRef(null)
    const backRef = useRef(null)
    const hasFlipped = useRef(false)

    useEffect(() => {
        if (!hasFlipped.current) {
            hasFlipped.current = true
            return
        }
        const target = flipped ? backRef.current : frontRef.current
        target.focus({ preventScroll: true })
    }, [flipped])

    const flipBackUnlessLink = (event) => {
        if (!event.target.closest("a")) {
            setFlipped(false)
        }
    }

    const flipBackOnEscape = (event) => {
        if (event.key === "Escape") {
            setFlipped(false)
        }
    }

    const style = { background: "linear-gradient(" + props.color1 + "," + props.color2 + ")" }

    const actions = props.links.map(link => link.to
        ? <NavLink key={link.label} to={link.to} className="btn btn-special btn-sm">{link.label}</NavLink>
        : <Button key={link.label} className="btn-special" size="sm" href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</Button>
    )

    return (
        <Col lg={4} md={6} className="mb-4">
            <Reveal className="h-100" delay={props.delay}>
                <div className={flipped ? "project-tile flipped" : "project-tile"}>
                    <div className="tile-inner">
                        <button
                            type="button"
                            ref={frontRef}
                            className="tile-face tile-front"
                            style={style}
                            onClick={() => setFlipped(true)}
                            aria-label={props.name + ": show details"}>
                            <span className="tile-caption">
                                <span className="category">{props.category}</span>
                                <strong className="name">{props.name}</strong>
                            </span>
                            <img src={props.image} className="tile-image" alt="" />
                        </button>
                        <div
                            ref={backRef}
                            tabIndex={-1}
                            className="tile-face tile-back"
                            style={style}
                            onClick={flipBackUnlessLink}
                            onKeyDown={flipBackOnEscape}>
                            <div className="tile-details">
                                <h5 className="category">{props.category}</h5>
                                <h3>{props.name}</h3>
                                <p>{props.description}</p>
                                <div className="chips">
                                    {props.tags.map(tag => <span key={tag} className="chip">{tag}</span>)}
                                </div>
                                <div className="actions">{actions}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </Reveal>
        </Col>
    )
}

export default ProjectTile
