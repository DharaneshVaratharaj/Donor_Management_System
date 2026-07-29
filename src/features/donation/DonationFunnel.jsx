import React from "react";

// Multi-step donation funnel scaffold. Replace local stubs with payment integrations.
export default function DonationFunnel() {
  const [step, setStep] = React.useState(0);
  const [state, setState] = React.useState({ amount: 500, donorName: "", tribute: null });

  return (
    <section className="donation-funnel">
      <h3>Donate</h3>
      {step === 0 && (
        <div>
          <h4>Select amount</h4>
          {[250, 500, 1000].map((a) => (
            <button key={a} onClick={() => setState((s) => ({ ...s, amount: a }))}>{a}</button>
          ))}
          <div>
            <button onClick={() => setStep(1)}>Next</button>
          </div>
        </div>
      )}
      {step === 1 && (
        <div>
          <h4>Your details</h4>
          <input placeholder="Name" value={state.donorName} onChange={(e) => setState((s) => ({ ...s, donorName: e.target.value }))} />
          <button onClick={() => setStep(2)}>Next</button>
        </div>
      )}
      {step === 2 && (
        <div>
          <h4>Payment</h4>
          <p>Amount: {state.amount}</p>
          <button onClick={() => alert("Process payment (stub)")}>Pay (stub)</button>
        </div>
      )}
    </section>
  );
}
