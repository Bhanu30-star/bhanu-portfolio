import { motion } from 'framer-motion';
import { HiTrophy } from 'react-icons/hi2';
import { SectionHeading } from '../components/SectionHeading';
import { achievementsData } from '../data/education';

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Milestones"
          title="Achievements & Certifications"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {achievementsData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-card flex items-start gap-4 p-6 transition-all hover:border-indigo-500/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-md">
                <HiTrophy className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
