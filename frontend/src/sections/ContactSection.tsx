import { FormEvent, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import {
  HiEnvelope,
  HiMapPin,
  HiOutlinePaperAirplane,
  HiPhone,
} from 'react-icons/hi2';
import { SectionHeading } from '../components/SectionHeading';
import { ToastState } from '../components/Toast';
import { profileData } from '../data/profile';
import { submitContactForm } from '../services/api';
import { ContactPayload } from '../types/portfolio';

interface ContactSectionProps {
  onToast: (toast: ToastState) => void;
}

type FormErrors = Partial<Record<keyof ContactPayload, string>>;

export function ContactSection({ onToast }: ContactSectionProps) {
  const [form, setForm] = useState<ContactPayload>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await submitContactForm({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });
      onToast({ type: 'success', message: response.message });
      setForm({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      let message = 'Failed to send message. Please email directly.';
      if (axios.isAxiosError(err) && err.response?.data?.message) {
        const apiMsg = err.response.data.message;
        message = Array.isArray(apiMsg) ? apiMsg[0] : apiMsg;
      }
      onToast({ type: 'error', message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Me"
          subtitle="Have an opportunity or want to collaborate? Send a message directly."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="glass-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Contact Information
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Feel free to reach out via the form or any of the channels below.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-center gap-3 text-slate-700 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  <HiEnvelope className="h-5 w-5 text-indigo-500" />
                  <span>{profileData.email}</span>
                </a>
                <a
                  href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 text-slate-700 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  <HiPhone className="h-5 w-5 text-indigo-500" />
                  <span>{profileData.phone}</span>
                </a>
                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                  <HiMapPin className="h-5 w-5 text-indigo-500" />
                  <span>{profileData.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-300 dark:hover:border-indigo-400"
              >
                <FaLinkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-300 dark:hover:border-indigo-400"
              >
                <FaGithub className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            onSubmit={handleSubmit}
            noValidate
            className="glass-card space-y-4 p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-500">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Subject
              </label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Project Inquiry / Job Opportunity"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Message
              </label>
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message here..."
                className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <HiOutlinePaperAirplane className="h-4 w-4" />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
