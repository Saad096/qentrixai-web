"use client";

import { Modal } from "./Modal";
import { ContactForm } from "@/components/forms/ContactForm";

/**
 * The brief form, in a dialog. Same component and same /api/contact endpoint
 * as /contact -- there is one form on this site, not two that can drift.
 */
export function BriefDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Write to us"
      description="Tell us what takes your staff too long and what you'd like to change. A consultant replies within one business day."
    >
      <div className="px-6 py-6 md:px-8">
        <ContactForm />
      </div>
    </Modal>
  );
}
