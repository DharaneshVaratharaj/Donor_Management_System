export const bloodGroups = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];

export const priorityLevels = ["High", "Medium", "Low"];

export const languages = [
  { id: "en", label: "English" },
  { id: "hi", label: "हिंदी" },
  { id: "ta", label: "தமிழ்" },
];

export const defaultHospitals = [
  {
    id: 1,
    hospitalName: "City Care Hospital",
    city: "Chennai",
    speciality: "Emergency",
    contact: "9876543210",
    address: "12 Marina Road",
    telephone: "044-2345678",
    bloodGroups: ["O+", "A+", "B+"],
  },
  {
    id: 2,
    hospitalName: "Sunrise Medical Center",
    city: "Bengaluru",
    speciality: "Cardiology",
    contact: "9123456780",
    address: "88 MG Road",
    telephone: "080-4567890",
    bloodGroups: ["A-", "A+", "AB+"],
  },
  {
    id: 3,
    hospitalName: "Green Valley Hospital",
    city: "Hyderabad",
    speciality: "Surgery",
    contact: "9988776655",
    address: "45 Jubilee Hills",
    telephone: "040-3344556",
    bloodGroups: ["B-", "B+", "O+"],
  },
  {
    id: 4,
    hospitalName: "Riverfront Health",
    city: "Pune",
    speciality: "Transplant",
    contact: "9090909090",
    address: "22 Koregaon Park",
    telephone: "020-2211334",
    bloodGroups: ["O-", "O+", "AB-"],
  },
  {
    id: 5,
    hospitalName: "North Star Hospital",
    city: "Delhi",
    speciality: "Trauma",
    contact: "9012345678",
    address: "7 Ring Road",
    telephone: "011-7788990",
    bloodGroups: ["A+", "B+", "AB+"],
  },
];

export const navItems = [
  { id: "dashboard", labelKey: "page_dashboard" },
  { id: "patient", labelKey: "page_patient" },
  { id: "donor", labelKey: "page_donor" },
  { id: "hospital", labelKey: "page_hospital" },
  { id: "request", labelKey: "page_request" },
  { id: "match", labelKey: "page_match" },
  { id: "review", labelKey: "page_review" },
  { id: "support", labelKey: "Admin Support" },
];
