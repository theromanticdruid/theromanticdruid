'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // ========================================
    // TODO: Connect this to a backend or service!
    // Options:
    //   - Formspree (https://formspree.io) — easy, free tier
    //   - EmailJS (https://emailjs.com)
    //   - Your own API route in /app/api/contact/route.js
    // ========================================
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-bark text-parchment py-20 texture-overlay relative">
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">Reach Out</p>
          <h1
            className="text-4xl md:text-6xl font-bold mb-4"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Contact
          </h1>
          <p className="text-parchment/60">
            Questions, collaborations, or just want to say hello?
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="max-w-2xl mx-auto px-6 py-16">
        {submitted ? (
          <div className="bg-parchment rounded-lg p-10 text-center">
            <div className="text-4xl mb-4">✉️</div>
            <h2
              className="text-2xl font-bold text-bark mb-3"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              Message Sent!
            </h2>
            <p className="text-stone leading-relaxed">
              Thank you for reaching out. I&apos;ll get back to you as soon as possible.
            </p>
            <button
              onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}
              className="mt-6 text-moss font-semibold hover:text-moss-dark transition-colors"
            >
              Send another message
            </button>
          </div>
        ) : (
          <div className="bg-parchment rounded-lg p-8 md:p-10">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-bark mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-md border border-stone/20 bg-cream text-bark focus:outline-none focus:ring-2 focus:ring-moss/30 focus:border-moss transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-bark mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-md border border-stone/20 bg-cream text-bark focus:outline-none focus:ring-2 focus:ring-moss/30 focus:border-moss transition-colors"
                    placeholder="you@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-bark mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-md border border-stone/20 bg-cream text-bark focus:outline-none focus:ring-2 focus:ring-moss/30 focus:border-moss transition-colors"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-bark mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-md border border-stone/20 bg-cream text-bark focus:outline-none focus:ring-2 focus:ring-moss/30 focus:border-moss transition-colors resize-vertical"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="w-full bg-moss text-cream py-3 rounded-md font-semibold hover:bg-moss-dark transition-colors duration-200"
              >
                Send Message
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-stone/10 text-center">
              <p className="text-sm text-stone">
                You can also reach me directly on{' '}
                <a
                  href="https://www.youtube.com/@TheRomanticDruid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-moss hover:text-moss-dark font-semibold"
                >
                  YouTube
                </a>
                {' '}through comments or the community tab.
              </p>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
