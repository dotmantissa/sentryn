"use client";

import { useState } from "react";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";

export function ListServiceModal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>List a Service</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="List a Service">
        <div className="space-y-4">
          <input className="w-full rounded-[var(--r-sm)] border border-[var(--border-card)] bg-[var(--bg)] px-4 py-3" placeholder="Service name" />
          <textarea className="min-h-[120px] w-full rounded-[var(--r-sm)] border border-[var(--border-card)] bg-[var(--bg)] px-4 py-3" placeholder="Description" />
          <Button className="w-full">Submit Listing</Button>
        </div>
      </Modal>
    </>
  );
}
