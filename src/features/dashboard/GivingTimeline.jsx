import React from "react";

// Small scaffold for a vertical timeline. Replace mock data with Salesforce API calls.
export default function GivingTimeline({ events = [] }) {
  const mock = events.length ? events : [
    { id: 1, date: "2021-03-12", title: "Joined the Community" },
    { id: 2, date: "2022-07-01", title: "First Donation" },
    { id: 3, date: "2025-02-14", title: "5-Year Anniversary" },
  ];

  return (
    <section className="giving-timeline">
      <h3>Giving Timeline</h3>
      <ol>
        {mock.map((e) => (
          <li key={e.id} className="timeline-item">
            <time>{e.date}</time>
            <div className="timeline-content">{e.title}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}
