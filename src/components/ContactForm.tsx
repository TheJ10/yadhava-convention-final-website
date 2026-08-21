import { useState } from "react";

interface ContactFormProps {
  toEmail: string;
}

const eventTypes = [
  "Wedding",
  "Reception",
  "Engagement",
  "Corporate Event",
  "Social Celebration",
  "Other",
];

export default function ContactForm({ toEmail }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: eventTypes[0],
    date: "",
    guests: "",
    message: "",
  });

  const update =
    (field: keyof typeof values) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) =>
      setValues((v) => ({ ...v, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // NOTE: This is a static-site fallback (mailto) so the enquiry form
    // works with zero backend. Before launch, replace this with a real
    // form handler — e.g. Formspree, Getform, or a small serverless
    // function — and POST `values` to it instead.
    const subject = encodeURIComponent(
      `Enquiry: ${values.eventType} — ${values.name || "New enquiry"}`
    );
    const body = encodeURIComponent(
      `Name: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\nEvent type: ${values.eventType}\nPreferred date: ${values.date}\nApprox. guests: ${values.guests}\n\nMessage:\n${values.message}`
    );
    window.location.href = `mailto:${toEmail}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <p className="form-success-heading">Your email client should now be open.</p>
        <p className="form-success-body">
          If it didn't, write to us directly at{" "}
          <a href={`mailto:${toEmail}`}>{toEmail}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label className="field">
          <span>Name</span>
          <input
            type="text"
            required
            value={values.name}
            onChange={update("name")}
            autoComplete="name"
          />
        </label>
        <label className="field">
          <span>Phone</span>
          <input
            type="tel"
            required
            value={values.phone}
            onChange={update("phone")}
            autoComplete="tel"
          />
        </label>
      </div>

      <div className="field-row">
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            required
            value={values.email}
            onChange={update("email")}
            autoComplete="email"
          />
        </label>
        <label className="field">
          <span>Event Type</span>
          <select value={values.eventType} onChange={update("eventType")}>
            {eventTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="field-row">
        <label className="field">
          <span>Preferred Date</span>
          <input type="date" value={values.date} onChange={update("date")} />
        </label>
        <label className="field">
          <span>Approximate Guest Count</span>
          <input
            type="number"
            min="0"
            inputMode="numeric"
            value={values.guests}
            onChange={update("guests")}
          />
        </label>
      </div>

      <label className="field field-full">
        <span>Message</span>
        <textarea rows={5} value={values.message} onChange={update("message")} />
      </label>

      <button type="submit" className="form-submit">
        Send Enquiry
      </button>

      <style>{`
        .enquiry-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .field-row {
          display: grid;
          gap: 1.5rem;
        }

        @media (min-width: 640px) {
          .field-row {
            grid-template-columns: 1fr 1fr;
          }
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .field span {
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-basalt-700);
        }

        .field input,
        .field select,
        .field textarea {
          font-family: var(--font-body);
          font-size: 1rem;
          color: var(--color-basalt-900);
          background-color: transparent;
          border: none;
          border-bottom: 1px solid var(--color-stone-400);
          padding: 0.6rem 0.1rem;
          border-radius: 0;
        }

        .field input:focus,
        .field select:focus,
        .field textarea:focus {
          outline: none;
          border-color: var(--color-brass-500);
        }

        .field-full {
          width: 100%;
        }

        .form-submit {
          align-self: flex-start;
          margin-top: 0.5rem;
          background-color: var(--color-basalt-900);
          color: var(--color-stone-50);
          border: none;
          padding: 0.95rem 2rem;
          font-size: 0.9375rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .form-submit:hover {
          background-color: var(--color-brass-500);
        }

        .form-success {
          padding: 2rem 0;
        }

        .form-success-heading {
          font-family: var(--font-display);
          font-size: 1.375rem;
          color: var(--color-basalt-900);
        }

        .form-success-body {
          margin-top: 0.75rem;
          color: var(--color-basalt-700);
        }

        .form-success-body a {
          color: var(--color-brass-500);
        }
      `}</style>
    </form>
  );
}
