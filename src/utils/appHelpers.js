export function normalizeHospitals(hospitals, defaultHospitals) {
  return hospitals.map((hospital) => {
    const match = defaultHospitals.find(
      (item) => item.id === hospital.id || item.hospitalName === hospital.hospitalName,
    );

    return {
      ...hospital,
      bloodGroups:
        hospital.bloodGroups?.length > 0
          ? hospital.bloodGroups
          : match?.bloodGroups || (hospital.bloodGroup ? [hospital.bloodGroup] : ["O+"]),
    };
  });
}

export function createHospitalFormState(hospital) {
  return {
    hospitalName: hospital?.hospitalName || "",
    city: hospital?.city || "",
    email: hospital?.email || "",
    contact: hospital?.contact || "",
    address: hospital?.address || "",
    telephone: hospital?.telephone || "",
    bloodGroup: hospital?.bloodGroups?.[0] || "O+",
  };
}

export function formatValue(value) {
  return value || "-";
}

export function sanitizePhone(value) {
  return value.replace(/[^\d+]/g, "");
}

export function createEmailLink(recipients, subject, body) {
  const emails = recipients
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  if (emails.length === 1) {
    return `mailto:${emails[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return `mailto:?bcc=${emails.join(",")}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
