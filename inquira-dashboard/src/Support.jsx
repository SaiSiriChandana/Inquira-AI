import { useState } from "react";

export default function Support() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Connect to backend for sending support message
    console.log({ name, email, message });
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
    setTimeout(() => setSubmitted(false), 3000); // hide success message after 3s
  };

  const faqs = [
    {
      question: "How do I upload documents?",
      answer: "Go to Workspace → Smart Research Query and upload PDF files to generate reports.",
    },
    {
      question: "How do credits work?",
      answer: "Each report generation consumes 1 credit. Free users get limited credits per month.",
    },
    {
      question: "Can I upgrade my plan anytime?",
      answer: "Yes! Go to Plans page and select the plan that fits your needs.",
    },
  ];

  // Track which FAQ is open
  const [openIndex, setOpenIndex] = useState(null);
  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      <h2>🛠 Support</h2>

      <div className="support-container">
        {/* Contact Form */}
        <div className="contact-form card">
          <h3>Contact Us</h3>
          {submitted && <p className="success-msg">Your message has been sent!</p>}
          <form onSubmit={handleSubmit}>
            <label>Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <label>Your Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label>Your Message</label>
            <textarea
              placeholder="How can we help you?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              required
            />
            <button type="submit" className="primary-btn">Send Message</button>
          </form>
        </div>

        {/* FAQ Section */}
        <div className="faq-section card">
          <h3>Frequently Asked Questions</h3>
          {faqs.map((item, i) => (
            <div key={i} className="faq-item" onClick={() => toggleFAQ(i)}>
              <p className="faq-question">
                {item.question} <span>{openIndex === i ? "▲" : "▼"}</span>
              </p>
              {openIndex === i && <p className="faq-answer">{item.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

