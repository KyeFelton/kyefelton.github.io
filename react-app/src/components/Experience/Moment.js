import React from "react"

const Moment = ({ moment, index, open, onToggle }) => {
    const { Icon, date, label, description } = moment
    const panelId = `moment-${index}`

    return (
        <li className={open ? "moment is-open" : "moment"} style={{ "--moment-index": index }}>
            <button
                type="button"
                className="moment-toggle"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={onToggle}>
                <span className="moment-node"><Icon /></span>
                <span className="moment-date">{date}</span>
                <span className="moment-label">{label}</span>
            </button>
            <div id={panelId} className="moment-details">
                <div className="moment-details-inner">
                    <p className="moment-text">{description}</p>
                </div>
            </div>
        </li>
    )
}

export default Moment
