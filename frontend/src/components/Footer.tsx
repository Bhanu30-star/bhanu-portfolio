import { profileData } from '../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/70 py-8 text-center text-xs text-slate-500 dark:border-slate-800/70 dark:text-slate-400">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p>
          © {new Date().getFullYear()} {profileData.name}. Built with React,
          Tailwind CSS &amp; NestJS.
        </p>
      </div>
    </footer>
  );
}
