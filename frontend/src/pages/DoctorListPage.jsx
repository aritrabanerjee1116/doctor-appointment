import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Calendar, IndianRupee, Search, Stethoscope } from 'lucide-react';
import api from '../api/client';

const SPECIALIZATIONS = [
  'All',
  'Cardiologist',
  'Dermatologist',
  'Pediatrician',
  'Orthopedic',
  'Neurologist',
];

export default function DoctorListPage() {
  const [search, setSearch] = useState('');
  const [specialization, setSpecialization] = useState('All');

  const { data: doctors = [], isLoading, isError } = useQuery({
    queryKey: ['doctors'],
    queryFn: async () => {
      const { data } = await api.get('/doctors');
      return data;
    },
  });

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      const matchesSpec =
        specialization === 'All' ||
        doc.specialization.toLowerCase() === specialization.toLowerCase();
      const query = search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        doc.name.toLowerCase().includes(query) ||
        doc.specialization.toLowerCase().includes(query);
      return matchesSpec && matchesSearch;
    });
  }, [doctors, search, specialization]);

  const getAvailableCount = (doctor) => {
    const bookedSet = new Set(
      (doctor.bookedSlots || []).map((s) => `${s.date}|${s.time}`)
    );
    return (doctor.availableSlots || []).filter(
      (s) => !bookedSet.has(`${s.date}|${s.time}`)
    ).length;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Find Your Doctor</h1>
        <p className="text-slate-600 mt-1.5">
          Browse verified specialists, check real-time slot availability, and book your visit.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-8 shadow-xs space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by doctor name or specialization..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {SPECIALIZATIONS.map((spec) => (
            <button
              key={spec}
              onClick={() => setSpecialization(spec)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                specialization === spec
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-60 rounded-2xl bg-white border border-slate-200 p-6 animate-pulse"
            />
          ))}
        </div>
      )}

      {isError && (
        <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          Failed to load doctors. Please ensure the backend server is running.
        </div>
      )}

      {!isLoading && !isError && filteredDoctors.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <Stethoscope className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-slate-800">No doctors found</h3>
          <p className="text-sm text-slate-500 mt-1">
            Try clearing your search or selecting a different specialization.
          </p>
        </div>
      )}

      {!isLoading && !isError && filteredDoctors.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => {
            const openSlots = getAvailableCount(doctor);
            return (
              <div
                key={doctor._id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-base shrink-0">
                      {doctor.name
                        .replace('Dr. ', '')
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)}
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700">
                      {doctor.specialization}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 mt-4">{doctor.name}</h2>
                  {doctor.bio && (
                    <p className="text-sm text-slate-500 mt-1.5 line-clamp-2">{doctor.bio}</p>
                  )}

                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                      <IndianRupee className="w-3.5 h-3.5 text-slate-500" />
                      {doctor.fees} <span className="font-normal text-slate-500">/ visit</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      <Calendar className="w-3.5 h-3.5 text-teal-600" />
                      {openSlots} {openSlots === 1 ? 'slot' : 'slots'} open
                    </span>
                  </div>
                </div>

                <Link
                  to={`/book/${doctor._id}`}
                  className="mt-5 w-full py-2.5 px-4 rounded-xl bg-teal-600 text-white text-sm font-semibold text-center hover:bg-teal-700 transition-colors"
                >
                  Book Appointment
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
