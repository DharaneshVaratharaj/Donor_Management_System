import React from "react";

// Preference center scaffold. Wire toggles to Salesforce Contact fields via API service.
export default function PreferenceCenter({ prefs = {} }) {
  const [state, setState] = React.useState({ email: true, sms: false, mail: false, frequency: "monthly", ...prefs });

  return (
    <section className="preference-center">
      <h3>Communication Preferences</h3>
      <label>
        <input type="checkbox" checked={state.email} onChange={(e) => setState((s) => ({ ...s, email: e.target.checked }))} /> Email
      </label>
      <label>
        <input type="checkbox" checked={state.sms} onChange={(e) => setState((s) => ({ ...s, sms: e.target.checked }))} /> SMS
      </label>
      <label>
        <input type="checkbox" checked={state.mail} onChange={(e) => setState((s) => ({ ...s, mail: e.target.checked }))} /> Post
      </label>
      <div>
        <select value={state.frequency} onChange={(e) => setState((s) => ({ ...s, frequency: e.target.value }))}>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="quarterly">Quarterly</option>
        </select>
      </div>
      <div>
        <button type="button" onClick={() => alert("Save preferences (stub)")}>Save</button>
      </div>
    </section>
  );
}
