# Donor Management System

A Vite + React donor management app for patient requests, donor registration, hospital support, request matching, reviews, and operational reporting.

## New Features

- Dashboard page available after login for patients, donors, and hospitals.
- Live metrics for patients, donors, active donors, hospitals, accepted requests, and rejected requests.
- Blood inventory table that compares available donor units against current patient needs.
- Shortage alerts for low-stock blood groups.
- Recent high-priority request tracking.
- CSV report export for summary, inventory, and request data.

## Scripts

```bash
npm run dev
npm run build
npm run lint
```

On Windows PowerShell, use `cmd /c npm run <script>` if local script execution policy blocks `npm.ps1`.
## Email Notifications

The app can send patient, donor, and hospital notifications automatically by email through EmailJS.

1. Create an EmailJS service and template.
2. Add these variables to `.env`:

```env
VITE_EMAILJS_SERVICE_ID=YOUR_EMAILJS_SERVICE_ID
VITE_EMAILJS_TEMPLATE_ID=YOUR_EMAILJS_TEMPLATE_ID
VITE_EMAILJS_PUBLIC_KEY=YOUR_EMAILJS_PUBLIC_KEY
VITE_EMAILJS_ACCESS_TOKEN=
```

Use these template variables in EmailJS: `to_email`, `to_name`, `subject`, `message`, `from_name`, `sender_role`, `recipient_type`, `created_at`, and `reply_to`.

Patient and donor records now require an email address so automatic email notifications can be delivered. Notifications are still saved inside the app, and each notification shows whether email was sent, missing, failed, or not configured.
