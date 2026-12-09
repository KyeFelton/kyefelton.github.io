import React, { useEffect, useState } from "react"
import { Container } from "react-bootstrap"

import Reveal from "./utilities/Reveal"
import { Bot, Cloud, Database, KeyRound, Monitor, Server, Users, Workflow } from "./icons"

const skillGroups = [
    {
        title: "Frontend",
        Icon: Monitor,
        description: "I've created React frontends for enterprise applications, analytics tools and quick prototypes.",
        skills: ["HTML and CSS", "JavaScript", "TypeScript", "React", "Sass", "Tailwind", "Cypress", "Module Federation"]
    },
    {
        title: "Backend",
        Icon: Server,
        description: "I've delivered APIs and services for customer data, integrations, entitlements and supplier-facing applications.",
        skills: ["C#", ".NET", "Java", "Spring Boot", "Python", "FastAPI", "GraphQL"],
    },
    {
        title: "Data",
        Icon: Database,
        description: "I've worked across transactional, graph and warehouse databases, as well as developed my own knowledge graph.",
        skills: ["PostgreSQL", "Neo4j", "Snowflake", "Salesforce"],
    },
    {
        title: "Cloud",
        Icon: Cloud,
        description: "I've designed cloud platforms on GCP and Azure, including migrating an enterprise monolith on VMs to Kubernetes microservices.",
        skills: ["GCP", "Azure", "Kubernetes", "Istio"],
    },
    {
        title: "DevOps",
        Icon: Workflow,
        description: "I've automated infrastructure and deployment pipelines for applications, databases and cloud services.",
        skills: ["Docker", "Helm", "Pulumi", "Terraform", "GitHub Actions", "Datadog"],
    },
    {
        title: "Security",
        Icon: KeyRound,
        description: "I've implemented authorisation for APIs and MCP servers, agent identity and secrets management, while supporting teams through Auth0 migrations.",
        skills: ["Auth0", "OAuth2 and OIDC", "OpenFGA", "Vault"],
    },
    {
        title: "AI",
        Icon: Bot,
        description: "I've integrated AI into my daily workflows, deployed AI agents and generated code from specifications.",
        skills: ["Claude Code", "Google ADK", "Gemini Enterprise", "MCP servers"],
    },
    {
        title: "People",
        Icon: Users,
        description: "I've mentored engineers, onboarded teams and written the designs and guides that keep projects aligned.",
        skills: ["Mentoring", "Onboarding", "Technical design", "Delivery management", "Public speaking"],
    },
]

// The grid has a fixed height so opening a card only moves space between tracks.
// Weights are relative to the 1fr given to every other track.
const layouts = {
    4: { colWeight: 2, rowWeight: 3.5, height: 460 },
    2: { colWeight: 1.6, rowWeight: 3, height: 640 },
    1: { colWeight: 1, rowWeight: 7, height: 900 },
}

const getColumnCount = () => {
    if (window.matchMedia("(min-width: 992px)").matches) return 4
    if (window.matchMedia("(min-width: 768px)").matches) return 2
    return 1
}

const useColumnCount = () => {
    const [count, setCount] = useState(getColumnCount)

    useEffect(() => {
        const update = () => setCount(getColumnCount())
        window.addEventListener("resize", update)
        return () => window.removeEventListener("resize", update)
    }, [])

    return count
}

const tracks = (count, activeIndex, activeWeight) =>
    Array.from({ length: count }, (_, i) => `${i === activeIndex ? activeWeight : 1}fr`).join(" ")

const SkillCard = ({ group, open, onToggle }) => {
    const { Icon } = group
    const panelId = `skill-${group.title.toLowerCase()}`

    return (
        <div className={open ? "skill-card is-open" : "skill-card"} onClick={onToggle}>
            <h3 className="skill-title">
                <button
                    type="button"
                    className="skill-toggle"
                    aria-expanded={open}
                    aria-controls={panelId}>
                    <span className="skill-icon"><Icon /></span>
                    {group.title}
                </button>
            </h3>
            <div id={panelId} className="skill-details">
                <p>{group.description}</p>
                <div className="chips">
                    {group.skills.map(skill => <span key={skill} className="chip">{skill}</span>)}
                </div>
            </div>
        </div>
    )
}

const Skills = () => {
    const [activeIndex, setActiveIndex] = useState(null)
    const columns = useColumnCount()
    const rows = Math.ceil(skillGroups.length / columns)
    const { colWeight, rowWeight, height } = layouts[columns]
    const hasActive = activeIndex !== null

    const gridStyle = {
        height,
        gridTemplateColumns: tracks(columns, hasActive ? activeIndex % columns : null, colWeight),
        gridTemplateRows: tracks(rows, hasActive ? Math.floor(activeIndex / columns) : null, rowWeight),
    }

    const cards = skillGroups.map((group, index) => (
        <SkillCard
            key={group.title}
            group={group}
            open={index === activeIndex}
            onToggle={() => setActiveIndex(index === activeIndex ? null : index)}
        />
    ))

    return (
        <section id="about" className="section section-dark">
            <Container>
                <Reveal as="h2" className="section-heading">Skills</Reveal>
                <Reveal>
                    <div className="skill-grid" style={gridStyle}>{cards}</div>
                </Reveal>
            </Container>
        </section>
    )
}

export default Skills
