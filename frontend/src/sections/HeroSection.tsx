import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiArrowDownTray, HiEnvelope, HiOutlinePaperAirplane } from 'react-icons/hi2';
import profileImg from '../assets/images/profile.jpg';
import { profileData } from '../data/profile';
import { getResumeDownloadUrl } from '../services/api';

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = profileData.typingRoles[roleIndex];
    const speed = isDeleting ? 40 : 75;

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText.length < currentRole.length) {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === currentRole.length) {
        window.setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % profileData.typingRoles.length);
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden py-16 sm:py-24"
    >
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Available for Full-Stack Opportunities
          </span>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="gradient-text">{profileData.name}</span>
          </h1>

          <p className="mt-3 text-base font-semibold text-slate-700 dark:text-slate-200 sm:text-lg">
            {profileData.title}
          </p>

          <div className="mt-3 flex h-8 items-center font-mono text-sm font-medium text-indigo-600 dark:text-indigo-400 sm:text-base">
            <span>&gt; {typedText}</span>
            <span className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-indigo-500" />
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Building production business platforms, REST APIs, real-time workflows, and
            multi-key Gemini AI integrations with Next.js, React.js, NestJS, TypeORM, and SQL.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={getResumeDownloadUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-transform hover:-translate-y-0.5"
            >
              <HiArrowDownTray className="h-4 w-4" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
            >
              <HiOutlinePaperAirplane className="h-4 w-4" />
              Contact Me
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800/70"
            >
              View Projects
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
            >
              <FaGithub className="h-5 w-5" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
            >
              <FaLinkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Send Email"
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
            >
              <HiEnvelope className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center lg:col-span-5"
        >
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-brand-gradient opacity-30 blur-xl" />
            <img
              src={profileImg}
              alt="Bhanu Bansal"
              className="relative h-64 w-64 rounded-full border-4 border-white object-cover shadow-2xl dark:border-slate-800 sm:h-80 sm:w-80"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
