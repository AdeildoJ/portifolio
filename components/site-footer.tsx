import Link from "next/link";
import { links, person } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/70 py-10 text-sm text-slate-600 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-semibold text-ink dark:text-white">{person.name}</p>
          <p className="mt-1 max-w-md">{person.title}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link className="hover:text-ink dark:hover:text-white" href={links.github}>
            GitHub
          </Link>
          <Link className="hover:text-ink dark:hover:text-white" href={links.linkedin}>
            LinkedIn
          </Link>
          <Link className="hover:text-ink dark:hover:text-white" href={links.email}>
            E-mail
          </Link>
        </div>
      </div>
    </footer>
  );
}
