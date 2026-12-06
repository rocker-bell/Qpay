
import React, { useState } from "react";
import  supabase  from "../utils/supabase";
import "../Styles/Contact.css";

interface ContactRequest {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "replied" | "archived";
  created_at: string;
}

const ContactRequestTracker: React.FC = () => {
  const [requestId, setRequestId] = useState("");
  const [request, setRequest] = useState<ContactRequest | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSearch = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setLoading(true);
    setRequest(null);
    setErrorMessage("");

    try {
      const { data, error } = await supabase.rpc(
        "get_contact_request",
        {
          p_request_id: requestId.trim(),
        }
      );

      if (error) {
        throw error;
      }

      const result = data?.[0] as ContactRequest | undefined;

      if (!result) {
        setErrorMessage(
          "No contact request was found with this tracking ID."
        );
        return;
      }

      setRequest(result);
    } catch (error) {
      console.error("Request lookup error:", error);

      setErrorMessage(
        "Unable to retrieve your request. Please check the ID and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString();
  };

  return (
    <main className="contact-page">

      <section className="contact-hero">
        <div className="contact-label">
          <span className="status-dot" />
          REQUEST TRACKING
        </div>

        <h1>
          Follow your
          <br />
          <span>contact request.</span>
        </h1>

        <p>
          Enter your request tracking ID to view your submitted
          message and its latest status.
        </p>
      </section>

      <section className="contact-content tracker-content">

        <div className="contact-form-card tracker-card">

          <div className="contact-form-heading">
            <small>TRACK YOUR REQUEST</small>
            <h2>Request status</h2>
            <p>
              Use the tracking ID you received after submitting
              your contact form.
            </p>
          </div>

          <form onSubmit={handleSearch}>
            <div className="contact-field">
              <label htmlFor="request-id">
                Contact request ID
              </label>

              <input
                id="request-id"
                type="text"
                placeholder="Enter your request UUID"
                value={requestId}
                onChange={(e) => setRequestId(e.target.value)}
                required
              />
            </div>

            <button
              className="contact-submit-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? "Searching..." : "Track request"}
              {!loading && <span>↗</span>}
            </button>
          </form>

          {errorMessage && (
            <p className="contact-submit-note">
              {errorMessage}
            </p>
          )}

          {request && (
            <div className="tracker-result">

              <div className="tracker-result-header">
                <div>
                  <small>REQUEST STATUS</small>
                  <h3>{request.subject}</h3>
                </div>

                <span
                  className={`tracker-status status-${request.status}`}
                >
                  {request.status}
                </span>
              </div>

              <div className="tracker-details">
                <div>
                  <small>REQUEST ID</small>
                  <code>{request.id}</code>
                </div>

                <div>
                  <small>SUBMITTED BY</small>
                  <p>{request.name}</p>
                </div>

                <div>
                  <small>EMAIL</small>
                  <p>{request.email}</p>
                </div>

                <div>
                  <small>SUBMITTED ON</small>
                  <p>{formatDate(request.created_at)}</p>
                </div>
              </div>

              <div className="tracker-message">
                <small>YOUR ORIGINAL MESSAGE</small>
                <p>{request.message}</p>
              </div>

              <p className="tracker-help">
                Your request status is updated by the QPay support
                team. Check again later for changes.
              </p>

              

            </div>
          )}

        </div>

      </section>
    </main>
  );
};

export default ContactRequestTracker;
