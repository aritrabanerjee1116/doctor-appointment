import { Link } from 'react-router-dom';
import { Stethoscope } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 text-teal-700 font-bold text-lg">
              <span className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center">
                <Stethoscope className="w-4 h-4" />
              </span>
              <span>MediBook</span>
            </Link>
            <p className="text-sm text-slate-500 mt-3 leading-relaxed">
              Online doctor appointment booking system with real-time slot availability and
              verified specialists.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/" className="hover:text-teal-700 transition-colors">
                  Doctors
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-teal-700 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-teal-700 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-teal-700 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Clinic Hours</h3>
            <p className="text-sm text-slate-600">Mon – Sat: 9:00 AM – 6:00 PM</p>
            <p className="text-sm text-slate-500 mt-1">support@medibook.com</p>
            <p className="text-sm text-slate-500 mt-1">+91 78640 38716</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MediBook Clinic. All rights reserved.</p>
          <p>Online Doctor Appointment System</p>
        </div>
      </div>
    </footer>
  );
}
