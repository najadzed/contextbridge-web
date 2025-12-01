"use client";
import { useState } from "react";

export default function FeedbackSection() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  async function submitFeedback() {
    setStatus("Submitting...");

    await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, rating, message }),
    });

    setStatus("Thank you! Your feedback was submitted.");
    setName("");
    setMessage("");
    setRating(5);
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-[#111317] rounded-xl border border-white/10 mt-20">
      <h2 className="text-2xl font-bold mb-4">Feedback</h2>

      <label className="text-sm text-gray-300">Your name</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full mt-2 p-2 rounded bg-[#0e1013] border border-white/10 mb-4"
        placeholder="Enter your name"
      />

      <label className="text-sm text-gray-300">Rate your experience</label>
      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="w-full mt-2 p-2 rounded bg-[#0e1013] border border-white/10 mb-4"
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>{n} ⭐</option>
        ))}
      </select>

      <label className="text-sm text-gray-300">Your feedback</label>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full mt-2 p-3 rounded bg-[#0e1013] border border-white/10"
        rows={4}
        placeholder="Tell us what you think..."
      />

      <button
        onClick={submitFeedback}
        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold"
      >
        Submit Feedback
      </button>

      {status && <p className="text-green-400 mt-4 text-sm">{status}</p>}
    </div>
  );
}
