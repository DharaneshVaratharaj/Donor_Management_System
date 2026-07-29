import React from "react";

export default function SocialShareKit({ referralUrl = window?.location?.href }) {
  const shareText = encodeURIComponent(`Support my campaign: ${referralUrl}`);
  return (
    <div className="social-share-kit">
      <a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noreferrer">Share WhatsApp</a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(referralUrl)}`} target="_blank" rel="noreferrer">Share LinkedIn</a>
    </div>
  );
}
