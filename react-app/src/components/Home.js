import React from "react"
import { Container, Row, Col } from "react-bootstrap"
import { motion } from "framer-motion"
import Typewriter from "typewriter-effect"
import Header from './Header'
import Skills from "./Skills"
import Experience from "./Experience/Experience"
import Projects from "./Projects/ProjectList"
import Contact from "./Contact"
import Cat from "./Cat"
import zoom from "../images/zoom2.svg"

const Home = () => {

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}>
            <Header />
            <section id="home">
                <div className="intro">
                    <Container className="intro-inner">
                        <Row>
                            <Col xl>
                                <h1><Typewriter onInit={(typewriter) => { typewriter.typeString("Hi, I'm Kye.").start() }} /></h1>
                                <h3 className="mb-3">A software engineer.</h3>
                                <p className="bottom-margin-1">I'm a full-stack engineer based in Sydney with five years of experience building enterprise platforms on Azure and Google Cloud. Right now I'm building the platform that deploys AI agents across our organisation. I enjoy application development, cyber security and cloud infrastructure, and I use Claude Code every day.</p>
                            </Col>
                            <Col xl className="row-center bottom-margin-5 top-margin-3">
                                <img className="image-fit" src={zoom} alt="" />
                            </Col>
                        </Row>
                    </Container>
                </div>
            </section>
            <Skills />
            <Experience />
            <Projects />
            <Contact />
            <Cat />
        </motion.div>
    )
}

export default Home
