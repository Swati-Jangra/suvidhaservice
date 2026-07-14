"use client";

import { useState } from "react";

export default function FormStatus({ action, children, className = "form-card", successText = "Submitted successfully." }) {
  const [status, setStatus] = useState("");

  async function submit(event) {
    event.preventDefault();
    setStatus("Sending...");
    const form = event.currentTarget;
    const response = await fetch(action, {
      method: "POST",
      body: new FormData(form)
    });

    if (response.ok) {
      form.reset();
      setStatus(successText);
    } else {
      setStatus("Something went wrong. Please try again.");
    }
  }

  return (
    <form className={className} onSubmit={submit}>
      {children}
      {status ? <p className="form-status">{status}</p> : null}
    </form>
  );
}
