import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AlertCircle, ArrowLeft, Calendar, CheckCircle2, Clock, IndianRupee } from 'lucide-react';
import api from '../api/client';

export default function BookAppointmentPage() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const { data: doctor, isLoading, isError } = useQuery({
    queryKey: ['doctor', doctorId],
    queryFn: async () => {
      const { data } = await api.get(`/doctors/${doctorId}`);
      return data;
    },
  });

  const bookedSet = useMemo(() => {
    return new Set((doctor?.bookedSlots || []).map((s) => `${s.date}|${s.time}`));
  }, [doctor]);

  const dates = useMemo(() => {
    if (!doctor?.availableSlots) return [];
    return [...new Set(doctor.availableSlots.map((s) => s.date))].sort();
  }, [doctor]);

  useEffect(() => {
    if (dates.length > 0 && !selectedDate) {
      setSelectedDate(dates[0]);
    }
  }, [dates, selectedDate]);

  const slotsForDate = useMemo(() => {
    if (!doctor?.availableSlots || !selectedDate) return [];
    return doctor.availableSlots.filter((s) => s.date === selectedDate);
  }, [doctor, selectedDate]);

  const bookMutation = useMutation({
    mutationFn: async (payload) => {
      const { data } = await api.post('/appointments', payload);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doctors'] });
      queryClient.invalidateQueries({ queryKey: ['doctor', doctorId] });
      queryClient.invalidateQueries({ queryKey: ['my-appointments'] });
      navigate('/my-appointments');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return;
    bookMutation.mutate({
      doctorId,
      date: selectedDate,
      time: selectedTime,
    });
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 flex justify-center">
        <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (isError || !doctor) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700">
          Doctor not found.
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Doctors
      </Link>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700">
              {doctor.specialization}
            </span>
            <h1 className="text-2xl font-bold text-slate-900 mt-2">{doctor.name}</h1>
            {doctor.bio && <p className="text-sm text-slate-500 mt-1">{doctor.bio}</p>}
          </div>
          <div className="text-left sm:text-right shrink-0">
            <p className="text-xs text-slate-500">Consultation Fee</p>
            <p className="text-xl font-bold text-slate-900 inline-flex items-center">
              <IndianRupee className="w-4 h-4" />
              {doctor.fees}
            </p>
          </div>
        </div>

        {bookMutation.isError && (
          <div className="mt-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>
              {bookMutation.error?.response?.data?.message || 'Failed to book appointment.'}
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Date Selection */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-3">
              <Calendar className="w-4 h-4 text-teal-600" />
              1. Select Date
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {dates.map((date) => (
                <button
                  type="button"
                  key={date}
                  onClick={() => {
                    setSelectedDate(date);
                    setSelectedTime('');
                  }}
                  className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                    selectedDate === date
                      ? 'border-teal-600 bg-teal-50 text-teal-800'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  {date}
                </button>
              ))}
            </div>
          </div>

          {/* Time Slot Selection */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-3">
              <Clock className="w-4 h-4 text-teal-600" />
              2. Select Time Slot
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {slotsForDate.map((slot) => {
                const isBooked = bookedSet.has(`${slot.date}|${slot.time}`);
                const isSelected = selectedTime === slot.time;

                return (
                  <button
                    type="button"
                    key={slot.time}
                    disabled={isBooked}
                    onClick={() => setSelectedTime(slot.time)}
                    className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${
                      isBooked
                        ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed line-through'
                        : isSelected
                          ? 'border-teal-600 bg-teal-600 text-white cursor-pointer'
                          : 'border-slate-200 hover:border-teal-500 text-slate-700 cursor-pointer'
                    }`}
                  >
                    <span>{slot.time}</span>
                    {isBooked && <span className="text-[11px] no-underline">(Booked)</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={!selectedDate || !selectedTime || bookMutation.isPending}
            className="w-full py-3 rounded-xl bg-teal-600 text-white font-semibold text-sm hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            {bookMutation.isPending ? 'Confirming Booking...' : 'Confirm Appointment'}
          </button>
        </form>
      </div>
    </div>
  );
}
