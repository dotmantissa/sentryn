"use client";

import { useState } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";

export function ListServiceModal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>List a Service</Button>
      <Modal open={open} onClose={() => setOpen(false)}>
        <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>List a Service</div>
        <div style={{ display: "grid", gap: 12 }}>
          <input placeholder="Service name" style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--border-card)", borderRadius: 8, background: "var(--bg)" }} />
          <textarea rows={4} placeholder="Description" style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--border-card)", borderRadius: 8, background: "var(--bg)" }} />
          <Button fullWidth>Submit Listing</Button>
        </div>
      </Modal>
    </>
  );
}
