import React from "react"
import { BrowserRouter as Router, Route } from "react-router-dom"
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.scss'
import Home from './components/Home'
import ScrollToTop from './components/utilities/ScrollToTop'
import { AnimatePresence } from "framer-motion"


function App() {

  return (
    <>
      {
        <Router>
          <ScrollToTop />
          <AnimatePresence>
            <Route exact path="/" component={Home} key="0"/>
          </AnimatePresence>
        </Router>
      }
    </>
  );
}

export default App;
