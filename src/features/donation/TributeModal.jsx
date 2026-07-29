import React from "react";

export default function TributeModal({ open = false, onClose = () => {} }) {
  if (!open) return null;
  return (
    <div className="tribute-modal">
      <div className="modal-content">
        <h3>Dedicate this gift</h3>
        <input placeholder="Honoree name" />
        <textarea placeholder="Message to include in e-card" />
        <div>
          <button onClick={onClose}>Close</button>
          <button onClick={() => alert("Save tribute (stub)")}>Save</button>
        </div>
      </div>
    </div>
  );
}
