function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 px-5 py-6 text-left dark:border-slate-800 dark:bg-slate-950 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold text-slate-950 dark:text-white">
          Query Posts
        </p>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          Built with React, TanStack Query, TanStack Router, and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
