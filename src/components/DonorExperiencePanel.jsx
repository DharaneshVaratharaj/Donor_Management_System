import React from "react";

const donationTiers = [
  { id: "bronze", label: "Bronze", threshold: 0, benefits: "Emergency support updates and impact summaries." },
  { id: "silver", label: "Silver", threshold: 100, benefits: "Priority hospital alerts and recognition." },
  { id: "gold", label: "Gold", threshold: 250, benefits: "Quarterly tax-ready receipt pack and gratitude events." },
  { id: "platinum", label: "Platinum", threshold: 500, benefits: "Priority match notifications and leadership circle access." },
];

export default function DonorExperiencePanel({ donorName = "Donor" }) {
  const [amount, setAmount] = React.useState("100");
  const [tier, setTier] = React.useState("silver");
  const [status, setStatus] = React.useState("Secure checkout is ready for a quick contribution.");

  const parsedAmount = Number(amount);
  const activeTier = donationTiers.reduce((best, entry) => (parsedAmount >= entry.threshold ? entry : best), donationTiers[0]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setStatus("Please enter a valid contribution amount.");
      return;
    }

    setTier(activeTier.id);
    setStatus(`Quick donation of $${parsedAmount} prepared for ${donorName}. A receipt preview and secure payment link are ready.`);
  };

  return (
    <div className="donor-experience-card">
      <div className="donor-experience-card__header">
        <h3>Donor experience hub</h3>
        <p>Quick donation, donor tiers, tax-ready receipts, and secure payment guidance in one place.</p>
      </div>

      <form className="donor-experience-card__form" onSubmit={handleSubmit}>
        <label className="field-label" htmlFor="donor-amount">Amount (USD)</label>
        <input id="donor-amount" type="number" min="1" step="10" value={amount} onChange={(event) => setAmount(event.target.value)} />

        <label className="field-label" htmlFor="donor-tier">Preferred support tier</label>
        <select id="donor-tier" value={tier} onChange={(event) => setTier(event.target.value)}>
          {donationTiers.map((entry) => (
            <option key={entry.id} value={entry.id}>
              {entry.label}
            </option>
          ))}
        </select>

        <button type="submit" className="mini-btn">
          Prepare donation
        </button>
      </form>

      <div className="donor-experience-card__footer">
        <div className="donor-experience-card__chip">Tier: <strong>{activeTier.label}</strong></div>
        <div className="donor-experience-card__chip">Receipt: PDF-ready for tax filing</div>
        <div className="donor-experience-card__chip">Payment: secure checkout flow</div>
      </div>

      <p className="meta-text">{status}</p>

      <ul className="donor-experience-card__list">
        <li>RBAC keeps donor, patient, hospital, and admin views separated.</li>
        <li>MFA-ready workflow and session timeout reminders strengthen account safety.</li>
        <li>Automated receipt summaries can be sent after each contribution.</li>
      </ul>
    </div>
  );
}
