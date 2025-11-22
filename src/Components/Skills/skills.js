import React from "react";
import "./skills.css";
import { motion } from "framer-motion"; // optional but enhances animation

export const Skills = () => {
  return (
    <section id="skills">
      <motion.div
        className="skills-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="skillTitle">
          About <span className="skillHighlight">Me</span>
        </h2>

        <p className="skillDesc">
          I'm a <span className="highlightWord">Computer Science graduate</span> with a
          passion for designing and developing modern, responsive, and user-focused
          websites. I specialize in building efficient web solutions using technologies
          like <span className="highlightWord">React</span>,{" "}
          <span className="highlightWord">Node.js</span>,{" "}
          <span className="highlightWord">Express</span>, and{" "}
          <span className="highlightWord">MySQL</span>. Beyond coding, I’m a confident
          communicator with strong <span className="highlightWord">English-speaking skills</span>{" "}
          and proven <span className="highlightWord">leadership qualities</span>, enabling me
          to collaborate effectively and guide teams toward successful project outcomes.
        </p>
      </motion.div>
    </section>
  );
};

export default Skills;
