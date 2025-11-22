import React from "react"
import "./intro.css"
import myimg from "../assets/myimg.jpeg"
import { Link } from "react-scroll"

const Intro = () => {
    return (
        <section id="intro">
            <div className="introContent">
                <span className="hello">Hello,</span>
                <span className="introText">I'm <span className="name">Aditya Pratap Singh</span> <br /> Web Developer</span>
                <p className="introDesc">I am a passionate web developer with experience in creating dynamic and <br /> responsive websites.</p>
                <Link><button className="introButton">Download CV</button></Link>
            </div>
            <img src={myimg} alt="Intro Image" className="bg"/>
        </section>
    )
}

export default Intro;