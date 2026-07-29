import React from "react";

// LiveTicker scaffold. Replace polling with WebSocket or SSE for production.
export default function LiveTicker({ items = [] }) {
  const mock = items.length ? items : ["An anonymous donor from Mumbai contributed ₹5,000"];
  return (
    <div className="live-ticker">
      <marquee>{mock.join(" — ")}</marquee>
    </div>
  );
}
