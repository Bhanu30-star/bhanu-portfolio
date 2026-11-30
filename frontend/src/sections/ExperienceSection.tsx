import { motion } from 'framer-motion';
import appyzieLogo from '../assets/images/appyzie-logo.png';
import zucolLogo from '../assets/images/zucol-logo.png';
import { ErrorBanner } from '../components/ErrorBanner';
import { SectionHeading } from '../components/SectionHeading';
import { SkeletonCards } from '../components/SkeletonCards';
import { experienceData } from '../data/experience';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { fetchExperience } from '../services/api';

const companyLogos: Record<string, string> = {
  zucol: zucolLogo,
  appyzie: appyzieLogo,
};

export function ExperienceSection() {
  const { data: experiences, loading, error, refetch } = usePortfolioData(
    fetchExperience,
    experienceData,
  );

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Work History"
          subtitle="Production engineering across full-stack business platforms and AI-powered web applications."
        />

        {error && <ErrorBanner message={error} onRetry={refetch} />}

        {loading ? (
          <SkeletonCards count={2} />
        ) : (
          <div className="relative space-y-8 before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-indigo-500 before:to-purple-500 sm:before:left-6">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative pl-14 sm:pl-16"
              >
                <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border-2 border-indigo-500 bg-white p-1 shadow-md sm:h-12 sm:w-12">
                  <img
                    src={companyLogos[exp.logoKey] || zucolLogo}
                    alt={`${exp.company} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="glass-card p-6 transition-all hover:border-indigo-500/40">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                        {exp.company} · {exp.location}
                        {exp.product ? ` — ${exp.product}` : ''}
                      </p>
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {exp.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
