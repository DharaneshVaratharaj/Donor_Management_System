Advanced frontend features scaffold

This file lists the new UI scaffolds added and the suggested npm packages to install for full functionality.

New scaffolds added under `src/features/`:
- `dashboard/GivingTimeline.jsx` - donor timeline
- `dashboard/ProgressGauge.jsx` - radial gauges
- `dashboard/TaxVault.jsx` - tax document vault
- `dashboard/PreferenceCenter.jsx` - communication preferences
- `donation/DonationFunnel.jsx` - multi-step donation flow
- `donation/TributeModal.jsx` - tribute modal
- `p2p/CampaignCreator.jsx` - campaign creator
- `p2p/LiveTicker.jsx` - live ticker
- `p2p/SocialShareKit.jsx` - social sharing
- `admin/QRScanner.jsx` - QR scanner stub

Service & store stubs:
- `src/services/salesforce.js` (stubs for integration)
- `src/store/pledgeStore.js` (Zustand pledge queue)

Suggested packages to install:
npm install framer-motion @react-pdf/renderer zustand idb-keyval react-qr-reader

Notes:
- These are UI scaffolds and stubs; you'll need to wire OAuth, Salesforce REST endpoints, payment provider SDKs (Stripe / Apple Pay / Google Pay), and backend PDF generation as required.
