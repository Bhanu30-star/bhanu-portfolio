import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  HiChartBar,
  HiCodeBracket,
  HiCpuChip,
  HiCircleStack,
  HiServerStack,
  HiShieldCheck,
  HiSparkles,
  HiSquares2X2,
  HiWrenchScrewdriver,
} from 'react-icons/hi2';
import { ErrorBanner } from '../components/ErrorBanner';
import { SectionHeading } from '../components/SectionHeading';
import { SkeletonCards } from '../components/SkeletonCards';
import { skillsData } from '../data/skills';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { fetchSkills } from '../services/api';

const iconMap: Record<string, ReactNode> = {
  code: <HiCodeBracket className="h-5 w-5" />,
  layout: <HiSquares2X2 className="h-5 w-5" />,
  server: <HiServerStack className="h-5 w-5" />,
  database: <HiCircleStack className="h-5 w-5" />,
  sparkles: <HiSparkles className="h-5 w-5" />,
  shield: <HiShieldCheck className="h-5 w-5" />,
  chart: <HiChartBar className="h-5 w-5" />,
  wrench: <HiWrenchScrewdriver className="h-5 w-5" />,
  cpu: <HiCpuChip className="h-5 w-5" />,
};

export function SkillsSection() {
  const { data: skills, loading, error, refetch } = usePortfolioData(
    fetchSkills,
    skillsData,
  );

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Technologies I Work With"
          subtitle="Full-stack development, relational databases, authentication, AI/LLM orchestration, and computer science fundamentals."
        />

        {error && <ErrorBanner message={error} onRetry={refetch} />}

        {loading ? (
          <SkeletonCards count={6} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group, idx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="glass-card group p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 transition-colors group-hover:bg-brand-gradient group-hover:text-white dark:text-indigo-400">
                    {iconMap[group.iconKey] || <HiCodeBracket className="h-5 w-5" />}
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors group-hover:border-indigo-500/30 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
