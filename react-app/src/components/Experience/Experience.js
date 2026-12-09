import React, { useState } from "react"

import { Container } from "react-bootstrap"

import Moment from "./Moment"
import Reveal from "../utilities/Reveal"
import useReveal from "../utilities/useReveal"
import { BookOpen, GraduationCap, LayoutDashboard, ShieldCheck, Sprout } from "../icons"

const moments = [
    {
        Icon: BookOpen,
        date: "2016",
        label: "Sydney Uni student",
        description: "I studied Software Engineering (Honours) and Commerce (Finance) at the University of Sydney. My honours project explored how an ontology can power semantic search. I graduated with Distinction.",
    },
    {
        Icon: LayoutDashboard,
        date: "2021",
        label: "Joined Quantium",
        description: "I joined as a graduate engineer on a live analytics dashboard used by retailers and suppliers. I fixed and extended its reports, wrote automated tests and ran the releases to production.",
    },
    {
        Icon: GraduationCap,
        date: "Feb 2023",
        label: "Completed the Graduate Program",
        description: "I helped rebuild a flagship analytics product from a monolith to microservices on Kubernetes. I owned the rules layer that decides what data each customer can see and the wizards for creating reports. I then moved on to a new project to build the entire frontend for a secure data platform on Google Cloud.",
    },
    {
        Icon: ShieldCheck,
        date: "Apr 2025",
        label: "Promoted to Senior",
        description: "I moved into identity and security, helping teams leave a legacy login system for Auth0 and securing the MCP server behind Claude Desktop and the company's AI assistant. That led to my current work on the platform that builds, deploys and runs AI agents, where I designed how agents deploy and connect safely to tools like Atlassian and SharePoint.",
    },
    {
        Icon: Sprout,
        date: "Apr 2026",
        label: "Managing a graduate",
        description: "I manage a graduate engineer with quarterly objectives and weekly catch-ups.",
    },
]

// Relative to the 1fr given to every other moment
const ACTIVE_WEIGHT = 3.5

const columns = (activeIndex) =>
    moments.map((_, i) => `${i === activeIndex ? ACTIVE_WEIGHT : 1}fr`).join(" ")

const Experience = () => {
    const [activeIndex, setActiveIndex] = useState(null)
    const [ref, visible] = useReveal()

    return (
        <section id="experience" className="section section-dark section-continued">
            <Container>
                <Reveal as="h2" className="section-heading">Experience</Reveal>
                <ol
                    ref={ref}
                    className={visible ? "timeline is-visible" : "timeline"}
                    style={{ "--timeline-columns": columns(activeIndex) }}>
                    {moments.map((moment, index) => (
                        <Moment
                            key={moment.label}
                            moment={moment}
                            index={index}
                            open={index === activeIndex}
                            onToggle={() => setActiveIndex(index === activeIndex ? null : index)}
                        />
                    ))}
                </ol>
            </Container>
        </section>
    )
}

export default Experience
