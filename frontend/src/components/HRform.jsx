import React, { useState } from "react";

export default function HRForm() {
  const [form, setForm] = useState({ name: "", email: "", position: "", status: "" });
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generatePreview = () => {
    if (!form.name || !form.email || !form.position || !form.status) {
      setMessage({ type: "error", text: "Please fill all fields" });
      return;
    }

    const body =
      form.status === "selected"
        ? `Dear ${form.name},\n\nWe are pleased to inform you that you have been selected for the position of ${form.position}.\n\nPlease reply to this email to confirm your acceptance.\n\nBest regards,\nHR Team`
        : `Dear ${form.name},\n\nThank you for applying for the position of ${form.position}.\n\nWe regret to inform you that we have decided to move forward with other candidates.\n\nBest regards,\nHR Team`;

    setPreview(body);
    setMessage(null);
  };

  const sendEmail = async () => {
    try {
      const res = await fetch("http://localhost:5000/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setMessage({
        type: data.success ? "success" : "error",
        text: data.message,
      });
    } catch (err) {
      setMessage({ type: "error", text: "Failed to send email" });
    }
  };

  return (
    <div className="bg-white shadow-xl rounded-xl p-6 w-full max-w-lg">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">HR Email Response Tool</h2>

      <div className="space-y-3">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Candidate Name"
          className="w-full border p-2 rounded"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Candidate Email"
          className="w-full border p-2 rounded"
        />
        <input
          name="position"
          value={form.position}
          onChange={handleChange}
          placeholder="Position Applied"
          className="w-full border p-2 rounded"
        />

        <div className="flex space-x-4">
          <label>
            <input
              type="radio"
              name="status"
              value="selected"
              checked={form.status === "selected"}
              onChange={handleChange}
            />{" "}
            Selected
          </label>
          <label>
            <input
              type="radio"
              name="status"
              value="rejected"
              checked={form.status === "rejected"}
              onChange={handleChange}
            />{" "}
            Rejected
          </label>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={generatePreview}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Preview
          </button>
          <button
            onClick={sendEmail}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Send Email
          </button>
        </div>
      </div>

      {preview && (
        <div className="mt-4 bg-gray-50 border p-3 rounded whitespace-pre-line">
          <h3 className="font-medium mb-2">Email Preview:</h3>
          <p>{preview}</p>
        </div>
      )}

      {message && (
        <div
          className={`mt-4 p-2 text-center rounded ${
            message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}
    </div>
  );
}
