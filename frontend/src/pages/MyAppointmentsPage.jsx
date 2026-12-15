import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Calendar, Clock, IndianRupee, XCircle } from 'lucide-react';
import api from '../api/client';

export default function MyAppointmentsPage() {
  const queryClient = useQueryClient();

  const { data: appointments = [], isLoading, isError } = useQuery({
    queryKey: ['my-appointments'],
    queryFn: async () => {
      const { data } = await api.get('/my-appointments');
      return data;
    },
  });

  const cancelMutation = useMutation({
    mutationFn: async (appointmentId) => {
      const { data } = await api.patch(`/appointments/${appointmentId}/cancel`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-appointments'] });
      queryClient.invalidateQueries({ queryKey: ['doctors'] });
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Appointments</h1>
          <p className="text-slate-600 mt-1">View your upcoming visits or cancel a booking.</p>
        </div>
        <Link
          to="/"
          className="px-4 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors self-start sm:self-auto"
        >
          Book New Appointment
        </Link>
      </div>

      {isLoading && (
        <div className="space-y-4">
          {[1, 2].map((n) => (
            <div key={n} className="h-28 rounded-2xl bg-white border border-slate-200 animate-pulse" />
          ))}
        </div>
      )}

      {isError && (
        <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          Failed to load your appointments.
        </div>
      )}

      {!isLoading && !isError && appointments.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-slate-800">No appointments yet</h3>
          <p className="text-sm text-slate-500 mt-1">
            Browse our doctors and book your first consultation.
          </p>
        </div>
      )}

      {!isLoading && !isError && appointments.length > 0 && (
        <div className="space-y-4">
          {appointments.map((appt) => {
            const isBooked = appt.status === 'booked';
            return (
              <div
                key={appt._id}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="text-lg font-bold text-slate-900">
                      {appt.doctorId?.name || 'Doctor'}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-700">
                      {appt.doctorId?.specialization}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                        isBooked
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {appt.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-teal-600" />
                      {appt.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-teal-600" />
                      {appt.time}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-slate-800">
                      <IndianRupee className="w-3.5 h-3.5" />
                      {appt.doctorId?.fees}
                    </span>
                  </div>
                </div>

                {isBooked && (
                  <button
                    onClick={() => cancelMutation.mutate(appt._id)}
                    disabled={cancelMutation.isPending}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 text-rose-600 text-sm font-semibold hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                  >
                    <XCircle className="w-4 h-4" />
                    Cancel Appointment
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
