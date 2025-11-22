import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./contact.css";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .sendForm(
        "service_kwix7qf", 
        "template_hq2xg5r", 
        form.current,
        "Jbgg9EbDt5L-LqRWNODd9"
      )
      .then(
        (result) => {
          console.log(result.text);
          setStatus("Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          console.log(error.text);
          setStatus("Failed to send message. Please try again!");
        }
      );
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">
        Contact <span className="highlight">Me</span>
      </h2>
      <p className="contact-subtitle">
        Got a project, question, or opportunity? Let’s connect!
      </p>

      <form ref={form} onSubmit={sendEmail} className="contact-form">
        <input type="text" name="user_name" placeholder="Your Name" required />
        <input type="email" name="user_email" placeholder="Your Email" required />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          required
        ></textarea>
        <button type="submit">Send Message</button>
      </form>

      {status && <p className="status">{status}</p>}
    </section>
  );
};

export default Contact;
