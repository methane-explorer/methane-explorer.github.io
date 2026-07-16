import { Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-5 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center gap-2 px-4 text-center sm:px-6">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          © 2026 <span className="font-semibold text-slate-700 dark:text-slate-200">Sharad Gupta</span> · Methane Algorithm Explorer
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs">
          <a
            href="https://github.com/sharadgupta27"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub — sharadgupta27"
            className="flex items-center gap-1.5 text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <Github className="h-3.5 w-3.5" /> @sharadgupta27
          </a>
          <a
            href="https://www.linkedin.com/in/sharadgupta27/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn — sharadgupta27"
            className="flex items-center gap-1.5 text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <Linkedin className="h-3.5 w-3.5" /> in/sharadgupta27
          </a>
          <a
            href="mailto:sharadgupta27@gmail.com"
            title="Email — sharadgupta27@gmail.com"
            className="flex items-center gap-1.5 text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" /> sharadgupta27@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
