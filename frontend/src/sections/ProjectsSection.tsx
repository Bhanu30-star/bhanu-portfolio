import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiArrowTopRightOnSquare, HiEye } from 'react-icons/hi2';
import bthawkPreview from '../assets/images/bthawk-logo.png';
import skillarPreview from '../assets/images/skillar-logo.png';
import { ErrorBanner } from '../components/ErrorBanner';
import { ProjectModal } from '../components/ProjectModal';
import { SectionHeading } from '../components/SectionHeading';
import { SkeletonCards } from '../components/SkeletonCards';
import { projectsData } from '../data/projects';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { fetchProjects } from '../services/api';
import { ProjectItem } from '../types/portfolio';

const projectImages: Record<string, string> = {
  bthawk: bthawkPreview,
  skillar: skillarPreview,
};

export function ProjectsSection() {
  const { data: projects, loading, error, refetch } = usePortfolioData(
    fetchProjects,
    projectsData,
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Work"
          subtitle="Click any project card to view detailed contributions and architecture highlights."
        />

        {error && <ErrorBanner message={error} onRetry={refetch} />}

        {loading ? (
          <SkeletonCards count={2} />
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                onClick={() => setSelectedProject(project)}
                className="glass-card group cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10"
              >
                <div className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800">
                  <img
                    src={projectImages[project.imageKey] || bthawkPreview}
                    alt={`${project.title} logo`}
                    className="h-44 w-full object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-slate-950/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    {project.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      <HiEye className="h-4 w-4" />
                      View Details
                    </span>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                    >
                      Live Site
                      <HiArrowTopRightOnSquare className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
