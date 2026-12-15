import { Link } from 'react-router-dom';
import { Activity, Baby, Bone, Brain, Heart, Sparkles } from 'lucide-react';

const SERVICES = [
  {
    icon: Heart,
    title: 'Cardiology',
    description:
      'Preventive heart screenings, ECG evaluation, hypertension management, and cardiac consultations.',
  },
  {
    icon: Sparkles,
    title: 'Dermatology',
    description:
      'Diagnosis and treatment for acne, eczema, allergies, hair loss, and clinical skin care.',
  },
  {
    icon: Baby,
    title: 'Pediatrics',
    description:
      'Child wellness checkups, immunization guidance, nutrition tracking, and adolescent care.',
  },
  {
    icon: Bone,
    title: 'Orthopedics',
    description:
      'Joint pain relief, sports injury recovery, fracture follow-ups, and spine rehabilitation.',
  },
  {
    icon: Brain,
    title: 'Neurology',
    description:
      'Comprehensive care for migraines, nerve disorders, sleep issues, and neurological wellness.',
  },
  {
    icon: Activity,
    title: 'General Health Checkups',
    description:
      'Routine consultations, lab report reviews, and personalized preventive care plans.',
  },
];

export default function ServicesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Our Medical Services</h1>
        <p className="text-slate-600 mt-1.5 max-w-2xl">
          Explore our specialized departments and book a time slot with the right doctor for your
          needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">{service.title}</h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{service.description}</p>
              </div>
              <Link
                to="/"
                className="mt-5 inline-flex items-center text-sm font-semibold text-teal-700 hover:text-teal-800"
              >
                Find a specialist →
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
