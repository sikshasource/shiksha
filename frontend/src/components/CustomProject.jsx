import { useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { topics } from "../content/topics";

const budgets = ["To be discussed", "₹2,000 - ₹4,000", "₹4,000 - ₹6,000", "₹6,000 - ₹10,000", "₹10,000+"];

export default function CustomProject({ project = "" }) {
  const [submission, setSubmission] = useState({ phase: "idle", message: "" });
  const inFlight = useRef(false);
  const submitting = submission.phase === "pending";

  async function handleSubmit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const value = (name) => String(fields.get(name) ?? "").trim();
    if (!value("email") && !value("phone")) {
      setSubmission({ phase: "error", message: "Enter an email address or phone number so we can reply." });
      form.elements.email.focus();
      return;
    }
    if (!value("name") || !value("description")) {
      setSubmission({ phase: "error", message: "Enter your name and describe your project requirements." });
      form.elements[!value("name") ? "name" : "description"].focus();
      return;
    }

    const additionalDetails = [
      ["Reply email", "email"], ["Reply phone", "phone"], ["College", "college"], ["Course", "course"], ["Project idea", "project"], ["Expected timeline", "timeline"],
    ].filter(([, name]) => value(name)).map(([label, name]) => `${label}: ${value(name)}`);
    const payload = {
      name: value("name"),
      domain: value("domain"),
      budget: value("budget"),
      description: [value("description"), ...additionalDetails].join("\n"),
    };

    inFlight.current = true;
    setSubmission({ phase: "pending", message: "" });
    try {
      const response = await fetch("https://shiksha-l2iu.onrender.com/api/custom-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const detail = await response.json().catch(() => null);
        throw new Error(detail?.message || "We couldn’t send your enquiry. Please try again or contact us on WhatsApp.");
      }
      form.reset();
      setSubmission({ phase: "success", message: "Your enquiry was sent. The team can use the contact details you provided to reply." });
    } catch (error) {
      setSubmission({ phase: "error", message: error instanceof TypeError ? "The enquiry service is unavailable. Try again or contact us on WhatsApp." : error.message });
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <form onSubmit={handleSubmit} className="ui-card marketing-form" aria-labelledby="enquiry-title" aria-busy={submitting}>
      <h2 id="enquiry-title">Tell us about your project</h2>
      <p id="enquiry-help">Fields marked * are required. Provide at least one way for us to reply.</p>
      <label>Student name *<input name="name" autoComplete="name" required /></label>
      <div className="marketing-filter-grid">
        <label>Email address<input type="email" name="email" autoComplete="email" aria-describedby="enquiry-help" /></label>
        <label>Phone number<input type="tel" name="phone" autoComplete="tel" aria-describedby="enquiry-help" /></label>
        <label>College or university<input name="college" autoComplete="organization" /></label>
        <label>Course<input name="course" /></label>
        <label>Technology preference *<select name="domain" required defaultValue="">
          <option value="" disabled>Choose a technology</option>
          {topics.slice(0, 7).map((topic) => <option key={topic.id}>{topic.short}</option>)}
          <option>Cyber Security</option><option>Mobile Application</option><option>Cloud Computing</option><option>Undecided or other</option>
        </select></label>
        <label>Budget preference *<select name="budget" required>{budgets.map((budget) => <option key={budget}>{budget}</option>)}</select></label>
      </div>
      <label>Project title or idea<input name="project" defaultValue={project} /></label>
      <label>Expected timeline<input name="timeline" placeholder="For example, six weeks" /></label>
      <label>Project requirements *<textarea name="description" rows="5" required placeholder="What would you like to build or demonstrate?" /></label>
      <p className="text-sm">The details you enter are sent to Shiksha Source with this enquiry. Share requirements and a contact method. Leave out passwords, ID documents and private datasets.</p>
      <div className="enquiry-feedback"><p role="alert">{submission.phase === "error" && submission.message}</p><p role="status">{submission.phase === "success" && submission.message}</p></div>
      <button type="submit" className="ui-button disabled:opacity-60" disabled={submitting}>{submitting && <LoaderCircle size={18} aria-hidden="true" className="animate-spin" />}{submitting ? "Sending enquiry…" : "Send project enquiry"}</button>
    </form>
  );
}
