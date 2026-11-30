import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { profileData } from '../data/profile';

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Production Web & AI Systems"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="glass-card p-6 sm:p-8 lg:col-span-8"
          >
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
              {profileData.summary}
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            {profileData.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card flex flex-col justify-center p-5 transition-transform hover:-translate-y-0.5"
              >
                <span className="font-display text-2xl font-bold gradient-text">
                  {stat.value}
                </span>
                <span className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
