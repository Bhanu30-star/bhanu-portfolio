import { motion } from 'framer-motion';
import { HiAcademicCap } from 'react-icons/hi2';
import { SectionHeading } from '../components/SectionHeading';
import { educationData } from '../data/education';

export function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {educationData.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-card p-6 transition-all hover:border-indigo-500/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <HiAcademicCap className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {edu.period}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                {edu.institution}, {edu.location}
              </p>

              <div className="mt-4 inline-block rounded-lg bg-indigo-500/10 px-3 py-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                {edu.score}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
