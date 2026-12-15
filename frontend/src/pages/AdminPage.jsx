import { useQuery } from '@tanstack/react-query';
import { ShieldCheck } from 'lucide-react';
import api from '../api/client';

export default function AdminPage() {
  const { data: appointments = [], isLoading, isError } = useQuery({
    queryKey: ['all-appointments'],
    queryFn: async () => {
      const { data } = await api.get('/all-appointments');
      return data;
    },
  });

  const bookedCount = appointments.filter((a) => a.status === 'booked').length;
  const cancelledCount = appointments.filter((a) => a.status === 'cancelled').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <span className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center">
          <ShieldCheck className="w-5 h-5" />
        </span>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-600 text-sm">All patient appointments across the clinic.</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase">Total Bookings</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{appointments.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-emerald-600 uppercase">Active Booked</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">{bookedCount}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase">Cancelled</p>
          <p className="text-2xl font-bold text-slate-700 mt-1">{cancelledCount}</p>
        </div>
      </div>

      {isLoading && (
        <div className="h-48 rounded-2xl bg-white border border-slate-200 animate-pulse" />
      )}

      {isError && (
        <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          Failed to load all appointments. Admin access required.
        </div>
      )}

      {!isLoading && !isError && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
                  <th className="py-3.5 px-4">Patient</th>
                  <th className="py-3.5 px-4">Doctor</th>
                  <th className="py-3.5 px-4">Specialization</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Time</th>
                  <th className="py-3.5 px-4">Fees</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {appointments.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-slate-500">
                      No appointments recorded yet.
                    </td>
                  </tr>
                ) : (
                  appointments.map((appt) => (
                    <tr key={appt._id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-4">
                        <p className="font-medium text-slate-900">
                          {appt.userId?.name || 'Unknown'}
                        </p>
                        <p className="text-xs text-slate-500">{appt.userId?.email}</p>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-800">
                        {appt.doctorId?.name || 'Doctor'}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {appt.doctorId?.specialization}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">{appt.date}</td>
                      <td className="py-3.5 px-4 text-slate-700">{appt.time}</td>
                      <td className="py-3.5 px-4 font-medium text-slate-800">
                        ₹{appt.doctorId?.fees}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                            appt.status === 'booked'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {appt.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
