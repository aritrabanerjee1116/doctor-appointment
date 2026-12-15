import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Clock, HeartPulse, ShieldCheck, Users } from 'lucide-react';

export default function AboutPage() {
  const highlights = [
    {
      icon: Users,
      title: 'Verified Specialists',
      description: 'Every doctor on MediBook is board-certified with transparent fees and profiles.',
    },
    {
      icon: Clock,
      title: 'Real-Time Slots',
      description: 'Live slot availability prevents double-booking and eliminates clinic waiting room delays.',
    },
    {
      icon: ShieldCheck,
      title: 'Secure & Private',
      description: 'Protected authentication and role-based access keep your appointment records safe.',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <section className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700">
          <HeartPulse className="w-3.5 h-3.5" />
          About MediBook
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-4">
          Healthcare scheduling made simple and reliable
        </h1>
        <p className="text-slate-600 mt-4 max-w-3xl leading-relaxed">
          MediBook connects patients with trusted medical specialists through an intuitive online
          booking experience. Whether you need a routine checkup, pediatric consultation, or
          specialist follow-up, you can compare doctors, check open time slots, and manage your
          appointments in one place.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-100">
          <div>
            <p className="text-3xl font-bold text-teal-700">5+</p>
            <p className="text-sm text-slate-500 mt-1">Medical Specialties</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-teal-700">100%</p>
            <p className="text-sm text-slate-500 mt-1">Conflict-Free Slot Booking</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-teal-700">24/7</p>
            <p className="text-sm text-slate-500 mt-1">Online Appointment Access</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.description}</p>
            </div>
          );
        })}
      </section>

      <section className="bg-teal-700 text-white rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-teal-100 text-sm font-medium">
            <Award className="w-4 h-4" />
            <span>Patient-First Care</span>
          </div>
          <h2 className="text-2xl font-bold">Ready to book your next consultation?</h2>
          <p className="text-teal-100 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Instant confirmation with easy cancellation anytime.
          </p>
        </div>
        <Link
          to="/"
          className="px-5 py-2.5 rounded-xl bg-white text-teal-800 font-semibold text-sm hover:bg-teal-50 transition-colors shrink-0"
        >
          Browse Doctors
        </Link>
      </section>
    </div>
  );
}
