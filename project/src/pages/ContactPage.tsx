import React, { useState } from 'react';
import { MapPin, Phone, Clock, Send, CheckCircle } from 'lucide-react';

// Verified Pexels 200 OK — colorful bubble tea shop interior
const CONTACT_BANNER = 'https://images.pexels.com/photos/34732060/pexels-photo-34732060.jpeg?auto=compress&cs=tinysrgb&w=1400';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', message: '' });
  }

  const info = [
    { icon: <MapPin size={20} className="text-amber-500" />, label: 'Address', value: 'Miyapur, Hyderabad, Telangana 500049' },
    { icon: <Phone size={20} className="text-amber-500" />, label: 'Phone', value: '1234567890' },
    { icon: <Clock size={20} className="text-amber-500" />, label: 'Hours', value: 'Mon–Sun: 10:00 AM – 10:00 PM' },
  ];

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Banner */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={CONTACT_BANNER}
          alt="Boba Bliss bubble tea shop interior"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        <div className="absolute inset-0 flex flex-col justify-end max-w-6xl mx-auto px-4 sm:px-6 pb-6">
          <h1 className="text-4xl font-bold text-white">Contact Us</h1>
          <p className="text-gray-300 mt-1 text-sm">We'd love to hear from you.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-10">
        {/* Info */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Get in Touch</h2>
          <div className="space-y-5">
            {info.map((item, i) => (
              <div key={i} className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">{item.label}</p>
                  <p className="text-gray-700 text-sm mt-0.5 leading-relaxed">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 bg-amber-50 rounded-2xl border border-amber-100">
            <h3 className="font-semibold text-gray-800">Follow Us</h3>
            <p className="text-gray-500 text-sm mt-1">Find us on social media for daily specials and new flavors.</p>
            <div className="flex gap-3 mt-4">
              {['Instagram', 'Facebook', 'Twitter'].map(s => (
                <span key={s} className="px-3 py-1.5 bg-white text-amber-700 text-xs font-semibold rounded-lg border border-amber-200 cursor-pointer hover:bg-amber-100 transition-colors">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Send a Message</h2>
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle size={48} className="text-green-500 mb-4" />
              <h3 className="font-semibold text-gray-800 text-lg">Message Sent!</h3>
              <p className="text-gray-500 text-sm mt-2">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Priya Sharma"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="priya@example.com"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us your query or feedback..."
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-300 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-xl transition-colors shadow-sm"
              >
                <Send size={16} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
