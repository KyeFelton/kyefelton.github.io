import React from "react"
import { Container, Row } from "react-bootstrap"

import ProjectTile from "./ProjectTile"
import Reveal from "../utilities/Reveal"

import bunyipsImage from "../../images/fantasy.svg"
import weddingImage from "../../images/wedding.svg"
import thesisImage from "../../images/thesis.svg"

const projectData = [
    {
        key: 1,
        image: bunyipsImage,
        category: "Game companion",
        name: "Bunyips & Bandits",
        description: "A companion app for my own tabletop role-playing game. Players build characters step by step, roll dice on an interactive character sheet and browse the handbook to learn how to play.",
        tags: [],
        links: [
            { label: "Live site", href: "https://kyefelton.github.io/bunyips-and-bandits-app/" },
            { label: "Code", href: "https://github.com/KyeFelton/bunyips-and-bandits-app" },
        ],
        color1: "#fed57c",
        color2: "#68d0d1",
    },
    {
        key: 2,
        image: weddingImage,
        category: "Wedding website",
        name: "You're invited!",
        description: "A website for my own wedding. Guests explore a scrapbook-style collage of polaroids and magnets, and each one opens a section such as the RSVP form, venue, event details, FAQ and our story.",
        tags: [],
        links: [
            { label: "Live site", href: "https://wedding.katharine-and-kye.workers.dev" },
            { label: "Code", href: "https://github.com/KyeFelton/wedding-app" },
        ],
        color1: "#f8c6ff",
        color2: "#ffeec4",
    },
    {
        key: 3,
        image: thesisImage,
        category: "Knowledge graph",
        name: "USYD Search Engine",
        description: "My honours project at the University of Sydney. A Python crawler extracts information about the university from the web into a knowledge graph, and a React search engine turns a user's search into structured queries over it.",
        tags: [],
        links: [
            { label: "Demo", href: "https://www.youtube.com/watch?v=qn7f9XQjohc" },
            { label: "Knowledge graph code", href: "https://github.com/KyeFelton/usydknowledge" },
            { label: "Frontend code", href: "https://github.com/KyeFelton/usydsearch" },
        ],
        color1: "#7Cb1fe",
        color2: "#d16868",
    },
]

const Projects = () => {

    const projects = projectData.map(({ key, ...project }, index) => <ProjectTile key={key} delay={(index % 3) * 0.12} {...project} />)

    return (
        <section id="projects" className="section">
            <Container>
                <Reveal as="h2" className="section-heading">Personal Projects</Reveal>
                <Row>{projects}</Row>
            </Container>
        </section>
    )
}

export default Projects
