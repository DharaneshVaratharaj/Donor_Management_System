import axios from 'axios';

const baseURL = import.meta.env.VITE_SALESFORCE_BASE_URL || '';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const demoDonors = [
  {
    id: 1,
    name: 'Aarav Patel',
    age: 29,
    gender: 'Male',
    bloodGroup: 'O+',
    organDonor: 'Yes',
    organType: 'Kidney',
    phoneNumber: '9988776655',
    email: 'aarav@example.com',
    address: '2nd Floor, Care Plaza',
    city: 'Hyderabad',
    state: 'Telangana',
    lastDonationDate: '2026-05-12',
    availabilityStatus: 'Available',
  },
  {
    id: 2,
    name: 'Meera Iyer',
    age: 33,
    gender: 'Female',
    bloodGroup: 'A-',
    organDonor: 'Yes',
    organType: 'Liver',
    phoneNumber: '9845012345',
    email: 'meera@example.com',
    address: '12 Lake View Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    lastDonationDate: '2026-02-20',
    availabilityStatus: 'Available',
  },
];

const demoPatients = [
  {
    id: 1,
    patientName: 'Rohit Sharma',
    patientAddress: 'Indiranagar, Bengaluru',
    bloodGroupRequired: 'O+',
    organRequired: 'Kidney',
    hospitalName: 'Apollo Hospitals',
    hospitalAddress: 'Jubilee Hills, Hyderabad',
    doctorName: 'Dr. Nisha Reddy',
    contactNumber: '9876543210',
    email: 'rohit@example.com',
    address: 'Indiranagar, Bengaluru',
    emergencyLevel: 'High',
  },
];

const demoRequests = [
  {
    id: 1,
    bloodGroup: 'O+',
    quantity: 2,
    hospital: 'Apollo Hospitals',
    emergency: 'High',
    requestDate: '2026-07-18',
    status: 'Pending',
  },
];

const demoMatches = [
  {
    id: 1,
    donor: 'Aarav Patel',
    bloodGroup: 'O+',
    organType: 'Kidney',
    location: 'Hyderabad',
    status: 'Matched',
  },
];

export function checkDonorEligibility(donor) {
  const age = Number(donor.age);
  const weight = Number(donor.weight);
  const lastDonation = donor.lastDonationDate ? new Date(donor.lastDonationDate) : null;
  const today = new Date();

  if (!Number.isFinite(age) || age < 18) {
    return { isEligible: false, message: 'Donor must be at least 18 years old to donate blood.' };
  }

  if (!Number.isFinite(weight) || weight < 55) {
    return { isEligible: false, message: 'Donor must weigh at least 55 kg to donate blood.' };
  }

  if (lastDonation && !Number.isNaN(lastDonation.getTime())) {
    const diffInDays = Math.floor((today - lastDonation) / (1000 * 60 * 60 * 24));
    if (diffInDays < 90) {
      return {
        isEligible: false,
        message: 'Donor can donate only after 3 months from the last blood donation date.',
      };
    }
  }

  return { isEligible: true, message: 'Donor is eligible for blood donation.' };
}

export async function getDonors() {
  try {
    const response = await api.get('/donors');
    return response.data;
  } catch {
    return demoDonors;
  }
}

export async function createDonor(payload) {
  try {
    const response = await api.post('/donors', payload);
    return response.data;
  } catch {
    return { success: true, record: payload };
  }
}

export async function updateDonor(id, payload) {
  try {
    const response = await api.put(`/donors/${id}`, payload);
    return response.data;
  } catch {
    return { success: true, id, record: payload };
  }
}

export async function deleteDonor(id) {
  try {
    const response = await api.delete(`/donors/${id}`);
    return response.data;
  } catch {
    return { success: true, id };
  }
}

export async function getPatients() {
  try {
    const response = await api.get('/patients');
    return response.data;
  } catch {
    return demoPatients;
  }
}

export async function createPatient(payload) {
  try {
    const response = await api.post('/patients', payload);
    return response.data;
  } catch {
    return { success: true, record: payload };
  }
}

export async function createBloodRequest(payload) {
  try {
    const response = await api.post('/blood-requests', payload);
    return response.data;
  } catch {
    return { success: true, record: payload };
  }
}

export async function createOrganRequest(payload) {
  try {
    const response = await api.post('/organ-requests', payload);
    return response.data;
  } catch {
    return { success: true, record: payload };
  }
}

export async function createRequest(payload) {
  try {
    const response = await api.post('/requests', payload);
    return response.data;
  } catch {
    return { success: true, record: payload };
  }
}

export async function findMatchingDonor(payload) {
  try {
    const response = await api.post('/matches', payload);
    return response.data;
  } catch {
    return demoMatches;
  }
}

export async function getMatches(payload) {
  return findMatchingDonor(payload);
}

export async function updateRequestStatus(id, payload) {
  try {
    const response = await api.put(`/requests/${id}`, payload);
    return response.data;
  } catch {
    return { success: true, id, record: payload };
  }
}

export async function sendEmail(payload) {
  try {
    const response = await api.post('/email', payload);
    return response.data;
  } catch {
    return { success: true, record: payload };
  }
}

export async function getDashboardStatistics() {
  return dashboardStats;
}

export async function uploadDocuments(payload) {
  try {
    const response = await api.post('/documents', payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch {
    return { success: true, record: payload };
  }
}

export async function sendNotification(payload) {
  try {
    const response = await api.post('/notifications', payload);
    return response.data;
  } catch {
    return { success: true, record: payload };
  }
}

export const roleCredentials = {
  admin: { username: 'admin@dms.local', password: 'Admin@123' },
  donor: { username: 'donor@dms.local', password: 'Donor@123' },
  patient: { username: 'patient@dms.local', password: 'Patient@123' },
  hospital: { username: 'hospital@dms.local', password: 'Hospital@123' },
};

export const dashboardStats = {
  totalDonors: demoDonors.length,
  totalPatients: demoPatients.length,
  bloodRequests: demoRequests.length,
  organRequests: 3,
  pendingRequests: 2,
  matchedRequests: 2,
  rejectedRequests: 1,
};

export const notifications = [
  'Request Created',
  'Donor Matched',
  'Request Rejected',
  'Email Sent',
  'Donation Completed',
];