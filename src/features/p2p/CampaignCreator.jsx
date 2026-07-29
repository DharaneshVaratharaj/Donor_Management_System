import React from "react";

export default function CampaignCreator() {
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");

  return (
    <section className="campaign-creator">
      <h3>Create Your Campaign</h3>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea placeholder="Describe your campaign" value={description} onChange={(e) => setDescription(e.target.value)} />
      <div>
        <button onClick={() => alert("Create campaign (stub)")}>Create</button>
      </div>
    </section>
  );
}
