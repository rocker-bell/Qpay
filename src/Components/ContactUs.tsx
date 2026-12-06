
import React, { useState } from "react";
import  supabase  from "../utils/supabase.ts"
import "../Styles/Contact.css";

const CONTACT_EMAIL = "YOUR_SUPPORT_EMAIL@example.com";

const Contact: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "General inquiry",
    message: "",
  });


  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedRequestId, setSubmittedRequestId] = useState("");

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setLoading(true);
    setSubmitted(false);
    setErrorMessage("");

    try {
      const requestId = crypto.randomUUID();

      const { error } = await supabase
        .from("contact_messages")
        .insert([
          {
            id: requestId,
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject,
            message: form.message.trim(),
          },
        ]);

      if (error) {
          console.error("Contact submission error:", {
            message: error.message,
            details: error.details,
            hint: error.hint,
            code: error.code,
          });

          setErrorMessage(error.message);
          return;
        }

      setSubmitted(true);
      setSubmittedRequestId(requestId);

      setForm({
        name: "",
        email: "",
        subject: "General inquiry",
        message: "",
      });
    } catch (error) {
      console.error("Unexpected contact error:", error);
      setErrorMessage(
        "An unexpected error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">

      {/* HEADER */}
      <section className="contact-hero">
        <div className="contact-label">
          <span className="status-dot" />
          WE'RE HERE TO HELP
        </div>

        <h1>
          Let's talk about
          <br />
          <span>your next move.</span>
        </h1>

        <p>
          Have a question about Qpay? Need assistance with a transaction?
          <br />
          We're here to help you every step of the way.
        </p>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-content">

        {/* LEFT SIDE */}
        <div className="contact-info">

          <div className="contact-info-heading">
            <small>GET IN TOUCH</small>
            <h2>We'd love to hear from you.</h2>
            <p>
              Whether you have a question, feedback, or need technical
              assistance, send us a message.
            </p>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">✉</div>
            <div>
              <small>EMAIL SUPPORT</small>
              <h3>Get in touch</h3>
              <a href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </div>
            <span className="contact-arrow">↗</span>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">◈</div>
            <div>
              <small>BLOCKCHAIN SUPPORT</small>
              <h3>Transaction assistance</h3>
              <p>
                Questions about deposits, withdrawals or transfers?
              </p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">⌘</div>
            <div>
              <small>TECHNICAL SUPPORT</small>
              <h3>Need technical help?</h3>
              <p>
                Report bugs or technical issues with the platform.
              </p>
            </div>
          </div>

          <div className="contact-security-note">
            <span>✦</span>
            <div>
              <strong>Your security matters.</strong>
              <p>
                Never share your private keys, recovery phrase,
                or wallet passwords with anyone.
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="contact-form-card">

          <div className="contact-form-heading">
            <small>SEND US A MESSAGE</small>
            <h2>How can we help?</h2>
            <p>
              Fill in the form below and tell us what's on your mind.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Full name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  maxLength={100}
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  maxLength={255}
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <select
                id="contact-subject"
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
              >
                <option>General inquiry</option>
                <option>Transaction issue</option>
                <option>Deposit or withdrawal</option>
                <option>Wallet connection</option>
                <option>Technical support</option>
                <option>Bug report</option>
                <option>Other</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                rows={6}
                placeholder="Tell us how we can help..."
                maxLength={5000}
                required
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
              />
            </div>

            <button
              className="contact-submit-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send message"}
              {!loading && <span>↗</span>}
            </button>

            {/* {submitted && (
              <p className="contact-submit-note">
                Your message has been sent successfully. Thank you
                for contacting Qpay!
              </p>
            )} */}

            {submitted && (
            <div className="contact-submit-note">
              <strong>Your request has been submitted successfully!</strong>
              <p>Save this tracking ID to follow your request:</p>

              <code>{submittedRequestId}</code>
            </div>

          )}
            {/* <div className="contact-track-link">
                    <p>Already submitted a request?</p>

                    <button
                        type="button"
                        onClick={() => {
                        window.dispatchEvent(
                            new CustomEvent("qpay:navigate", {
                            detail: "track",
                            })
                        );
                        }}
                    >
                        Track your existing request ↗
                    </button>
                </div> */}

            {errorMessage && (
              <p className="contact-submit-note">
                {errorMessage}
              </p>
            )}

            <p className="contact-privacy">
              <span>✦</span> Your information is used only to respond
              to your inquiry.
            </p>

          </form>
        </div>

      </section>

      {/* BOTTOM SECTION */}
      <section className="contact-bottom">
        <div>
          <span className="bottom-number">01</span>
          <h3>Simple communication</h3>
          <p>Reach out without unnecessary complexity.</p>
        </div>

        <div>
          <span className="bottom-number">02</span>
          <h3>Security first</h3>
          <p>Your wallet security always comes first.</p>
        </div>

        <div>
          <span className="bottom-number">03</span>
          <h3>We're listening</h3>
          <p>Your feedback helps improve Qpay.</p>
        </div>
      </section>

    </main>
  );
};

export default Contact;
