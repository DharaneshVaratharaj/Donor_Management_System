import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HeartPulse,
  ShieldCheck,
  Search,
  PhoneCall,
  Users,
  BarChart3,
  BellRing,
  Moon,
  Sun,
  Building2,
  MapPinned,
  Stethoscope,
} from 'lucide-react';

const stats = [
  { value: '1.4K+', label: 'Total Donors' },
  { value: '320', label: 'Total Patients' },
  { value: '58', label: 'Total Hospitals' },
  { value: '185', label: 'Blood Requests' },
  { value: '96', label: 'Successful Matches' },
];

const bloodGroups = [
  { group: 'O+', units: '78 Units', status: 'High Availability' },
  { group: 'A+', units: '42 Units', status: 'Stable' },
  { group: 'B+', units: '31 Units', status: 'Moderate' },
  { group: 'AB+', units: '16 Units', status: 'Critical' },
];

const hospitals = [
  { name: 'Apollo Hospitals', city: 'Hyderabad', type: 'Multi-speciality transplant care' },
  { name: 'Fortis Memorial', city: 'Bengaluru', type: 'Emergency blood bank' },
  { name: 'KIMS Health', city: 'Chennai', type: 'Organ transplant support' },
];

const testimonials = [
  { name: 'Dr. Nisha Reddy', quote: 'This platform dramatically shortens donor-to-patient matching time with a beautiful, reliable interface.' },
  { name: 'Rahul Verma', quote: 'The search logic and hospital coordination are incredibly helpful during emergency cases.' },
  { name: 'Sneha Iyer', quote: 'The profile and request flow give donors and patients confidence in the process.' },
];

const faqItems = [
  { q: 'How does the matching engine work?', a: 'The platform matches by blood group, organ compatibility, city, district, availability, and nearest location.' },
  { q: 'Can hospitals approve requests?', a: 'Yes, hospitals can review, approve, and track donor requests from their dashboard.' },
  { q: 'Are reports downloadable?', a: 'Admin users can export donor, patient, hospital, and request data as PDF and Excel files.' },
];

export default function LandingPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}>
      <section className={darkMode ? 'relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(244,63,94,0.22),_transparent_28%),linear-gradient(135deg,_#07111d,_#132235)]' : 'relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.22),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(244,63,94,0.18),_transparent_28%),linear-gradient(135deg,_#f5fbff,_#eff6ff,_#fdf2f8)]'}>
        <div className="mx-auto max-w-7xl px-6 py-7 lg:px-10">
          <nav className="mb-10 flex items-center justify-between rounded-full border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
            <div className="flex items-center gap-3 text-lg font-semibold">
              <HeartPulse className="text-sky-400" />
              <span>LifeBridge Donor System</span>
            </div>
            <div className="hidden items-center gap-5 text-sm md:flex">
              <a href="#home" className="hover:text-sky-400">Home</a>
              <a href="#about" className="hover:text-sky-400">About</a>
              <a href="#hospitals" className="hover:text-sky-400">Hospitals</a>
              <a href="#donors" className="hover:text-sky-400">Donors</a>
              <a href="#contact" className="hover:text-sky-400">Contact</a>
              <a href="/login" className="btn-secondary border-white/20 bg-white/10 text-white">Login</a>
            </div>
            <button type="button" onClick={() => setDarkMode((value) => !value)} className="rounded-full bg-slate-900/70 p-2 text-white">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </nav>

          <div id="home" className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="mb-4 inline-flex rounded-full bg-sky-500/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-sky-600">Healthcare matching platform</p>
              <h1 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">Connect patients, hospitals, and donors instantly.</h1>
              <p className="mt-5 max-w-2xl text-lg text-slate-300">
                Premium blood and organ coordination software that accelerates emergency match requests, donor verification, patient tracking, and hospital response.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="btn-primary">Emergency Blood Request</a>
                <a href="#donors" className="btn-secondary">Search Donor</a>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-5">
                {stats.map((item) => (
                  <div key={item.label} className="glass-card p-4">
                    <p className="text-2xl font-bold text-sky-600">{item.value}</p>
                    <p className="mt-1 text-xs text-slate-500">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="glass-card p-5">
              <div className="rounded-3xl border border-sky-200 bg-white/80 p-5 dark:bg-slate-900/60">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-sky-700">Live platform status</span>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700">Online</span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Nearest donors</p><p className="mt-1 text-2xl font-bold">42</p></div>
                  <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Emergency cases</p><p className="mt-1 text-2xl font-bold">16</p></div>
                  <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Matched today</p><p className="mt-1 text-2xl font-bold">53</p></div>
                  <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Blood units</p><p className="mt-1 text-2xl font-bold">312</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: 'Why Choose Us', text: 'Trusted healthcare workflows with address-aware matching, emergency visibility, and verified hospital coordination.' },
            { icon: Search, title: 'How It Works', text: 'Patients request blood or organs, donors are ranked by compatibility and distance, and hospitals can approve the best match.' },
            { icon: BarChart3, title: 'Smart Analytics', text: 'Track blood demand, matching accuracy, district insights, and donation growth over time.' },
          ].map(({ icon: Icon, title, text }) => (
            <motion.div whileHover={{ y: -6 }} key={title} className="glass-card p-5">
              <Icon className="mb-4 text-sky-600" size={28} />
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 text-slate-600">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="donors" className="bg-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="text-3xl font-bold text-slate-900">Blood Group Availability</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {bloodGroups.map((card) => (
              <div key={card.group} className="glass-card p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-700">{card.group}</p>
                <h3 className="mt-3 text-2xl font-bold text-slate-900">{card.units}</h3>
                <p className="mt-2 text-sm text-slate-500">{card.status}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="hospitals" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <h2 className="text-3xl font-bold text-slate-900">Featured Hospitals</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {hospitals.map((hospital) => (
            <div key={hospital.name} className="glass-card p-5">
              <Building2 className="mb-3 text-sky-600" />
              <h3 className="text-lg font-bold text-slate-900">{hospital.name}</h3>
              <p className="mt-2 text-slate-500">{hospital.city}</p>
              <p className="mt-1 text-sm text-slate-600">{hospital.type}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="text-3xl font-bold">Trusted by care teams and donors</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="glass-card bg-white/5 p-5 text-white">
                <p className="text-slate-200">“{item.quote}”</p>
                <p className="mt-4 text-sm font-semibold text-sky-300">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
        <div className="mt-8 space-y-3">
          {faqItems.map((item) => (
            <div key={item.q} className="glass-card p-4">
              <p className="font-semibold text-slate-900">{item.q}</p>
              <p className="mt-2 text-slate-600">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Contact</p>
              <h2 className="mt-3 text-3xl font-bold">Need urgent coordination?</h2>
              <p className="mt-3 text-slate-300">Get connected to an emergency response desk for blood and organ support.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-3 text-sky-300"><PhoneCall size={18} /> +91 90000 90000</div>
              <div className="mt-3 flex items-center gap-3 text-slate-300"><BellRing size={18} /> response@lifebridge.org</div>
              <div className="mt-5 flex gap-3">
                <a href="#" className="btn-primary">Emergency Request</a>
                <a href="/login" className="btn-secondary border-white/20 bg-white/10 text-white">Sign In</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-950 px-6 py-6 text-center text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
          <p>© 2026 LifeBridge Donor System</p>
          <div className="flex items-center gap-4">
            <span>About</span>
            <span>Hospitals</span>
            <span>Donors</span>
            <span>Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
