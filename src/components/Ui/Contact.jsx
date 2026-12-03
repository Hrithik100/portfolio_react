import React, { useRef, useState } from "react";
import { toast } from "react-toastify";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_YOUR_SERVICE_ID,
        import.meta.env.VITE_YOUR_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_YOUR_PUBLIC_KEY
      )
      .then(
        () => {
          toast.success("Message sent successfully");
          form.current.reset();
        },
        () => toast.error("Message not sent. Please try again.")
      )
      .finally(() => setSending(false));
  };

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <h2 className="section-title">Get in touch</h2>
        <div className="contact-grid">
          <div className="map">
            <iframe
              title="Map of Guwahati, Assam"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114612.72232136026!2d91.63284241113972!3d26.14303166701789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375a5a287f9133ff%3A0x2bbd1332436bde32!2sGuwahati%2C%20Assam!5e0!3m2!1sen!2sin!4v1680681366493!5m2!1sen!2sin"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <form className="form" ref={form} onSubmit={sendEmail}>
            <label>
              Name
              <input type="text" name="user_name" autoComplete="name" />
            </label>
            <label>
              Email
              <input type="email" name="user_email" autoComplete="email" required />
            </label>
            <label>
              Subject
              <input type="text" name="subject" />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} required></textarea>
            </label>
            <button type="submit" className="btn" disabled={sending}>
              {sending ? "Sending..." : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
