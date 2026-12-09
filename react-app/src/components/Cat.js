import React, { useEffect, useRef } from "react"

// Cat markup adapted from https://codepen.io/johanmouchet/pen/OXxvqM
const BLINK_MIN_DELAY_MS = 2500
const BLINK_MAX_DELAY_MS = 6000
const BLINK_DURATION_MS = 140
const DOUBLE_BLINK_CHANCE = 0.25
// Distance from the eye at which the pupil reaches the edge of its range.
const FULL_LOOK_DISTANCE_PX = 160
const PUPIL_RANGE_FRACTION = 0.8

const Cat = () => {
    const catRef = useRef(null)

    useEffect(() => {
        const cat = catRef.current
        const eyes = Array.from(cat.querySelectorAll(".cat-eye"))
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        let pointer = null
        let frame = null

        const lookAtPointer = () => {
            frame = null
            if (!pointer) return
            eyes.forEach((eye) => {
                const pupil = eye.querySelector(".cat-pupil")
                const eyeRect = eye.getBoundingClientRect()
                const dx = pointer.x - (eyeRect.left + eyeRect.width / 2)
                const dy = pointer.y - (eyeRect.top + eyeRect.height / 2)
                const distance = Math.hypot(dx, dy)
                const strength = Math.min(1, distance / FULL_LOOK_DISTANCE_PX)
                const maxX = ((eyeRect.width - pupil.offsetWidth) / 2) * PUPIL_RANGE_FRACTION
                const maxY = ((eyeRect.height - pupil.offsetHeight) / 2) * PUPIL_RANGE_FRACTION
                const offsetX = distance ? (dx / distance) * strength * maxX : 0
                const offsetY = distance ? (dy / distance) * strength * maxY : 0
                pupil.style.setProperty("--look-x", `${offsetX}px`)
                pupil.style.setProperty("--look-y", `${offsetY}px`)
            })
        }

        const scheduleLook = () => {
            if (frame === null) frame = requestAnimationFrame(lookAtPointer)
        }

        const handlePointerMove = (event) => {
            pointer = { x: event.clientX, y: event.clientY }
            scheduleLook()
        }

        window.addEventListener("pointermove", handlePointerMove)
        window.addEventListener("scroll", scheduleLook, { passive: true })
        window.addEventListener("resize", scheduleLook)

        const timers = new Set()
        let stopped = false

        const later = (callback, delay) => {
            const id = setTimeout(() => {
                timers.delete(id)
                callback()
            }, delay)
            timers.add(id)
        }

        const blink = (onDone) => {
            cat.classList.add("is-blinking")
            later(() => {
                cat.classList.remove("is-blinking")
                onDone()
            }, BLINK_DURATION_MS)
        }

        const scheduleBlink = () => {
            const delay = BLINK_MIN_DELAY_MS + Math.random() * (BLINK_MAX_DELAY_MS - BLINK_MIN_DELAY_MS)
            later(() => {
                if (stopped) return
                blink(() => {
                    if (Math.random() < DOUBLE_BLINK_CHANCE) {
                        later(() => blink(scheduleBlink), BLINK_DURATION_MS)
                    } else {
                        scheduleBlink()
                    }
                })
            }, delay)
        }

        if (!reducedMotion) scheduleBlink()

        return () => {
            stopped = true
            timers.forEach(clearTimeout)
            if (frame !== null) cancelAnimationFrame(frame)
            window.removeEventListener("pointermove", handlePointerMove)
            window.removeEventListener("scroll", scheduleLook)
            window.removeEventListener("resize", scheduleLook)
        }
    }, [])

    return (
        <div className="cat-peek" aria-hidden="true">
            <div className="cat" ref={catRef}>
                <div className="cat-ear cat-ear--left" />
                <div className="cat-ear cat-ear--right" />
                <div className="cat-face">
                    <div className="cat-eye cat-eye--left">
                        <div className="cat-eye-surface">
                            <div className="cat-pupil" />
                            <div className="cat-eyelid" />
                        </div>
                    </div>
                    <div className="cat-eye cat-eye--right">
                        <div className="cat-eye-surface">
                            <div className="cat-pupil" />
                            <div className="cat-eyelid" />
                        </div>
                    </div>
                    <div className="cat-nose" />
                </div>
            </div>
        </div>
    )
}

export default Cat
