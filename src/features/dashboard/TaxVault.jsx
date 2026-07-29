import React from "react";

// TaxVault scaffold: lists available years and provides download links.
// Integrate @react-pdf/renderer server-side or client-side to generate PDFs from Salesforce data.
export default function TaxVault({ years = [2023, 2024] }) {
  return (
    <section className="tax-vault">
      <h3>Annual Tax Documents</h3>
      <ul>
        {years.map((y) => (
          <li key={y}>
            <span>{y}</span>
            <button type="button" onClick={() => alert(`Generate PDF for ${y} (stub)`)}>Download PDF</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
