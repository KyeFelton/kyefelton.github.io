import React from "react"
import { Container, Button } from "react-bootstrap"
import { githubUrl, linkedinUrl } from "../links"

const Contact = () => {

    return (
        <section id="contact" className="section">
            <Container className="text-center">
                <h2 className="section-heading">Get in touch</h2>
                <p className="bottom-margin-2">I'm always happy to chat :)</p>
                <div className="actions actions-center">
                    <Button className="btn-special" href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</Button>
                    <Button className="btn-special" href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</Button>
                </div>
            </Container>
        </section>
    )
}

export default Contact
