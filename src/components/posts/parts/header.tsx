import { Link } from "@tanstack/react-router";

function Header() {
  return (
    <header className="border-b border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-950 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          className="text-xl font-bold text-slate-950 dark:text-white"
          to="/"
        >
          Query Posts
        </Link>

        <nav className="flex gap-3">
          <Link
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 [&.active]:bg-violet-100 [&.active]:text-violet-700 dark:text-slate-300 dark:hover:bg-slate-900 dark:[&.active]:bg-violet-950 dark:[&.active]:text-violet-100"
            to="/"
          >
            Home
          </Link>

          <Link
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 [&.active]:bg-violet-100 [&.active]:text-violet-700 dark:text-slate-300 dark:hover:bg-slate-900 dark:[&.active]:bg-violet-950 dark:[&.active]:text-violet-100"
            to="/about"
          >
            About
          </Link>

          <Link
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 [&.active]:bg-violet-100 [&.active]:text-violet-700 dark:text-slate-300 dark:hover:bg-slate-900 dark:[&.active]:bg-violet-950 dark:[&.active]:text-violet-100"
            to="/posts"
          >
            Posts
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
