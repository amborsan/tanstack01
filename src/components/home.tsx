import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { fetchData } from "../api/api";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const postsUrl = "https://jsonplaceholder.typicode.com/posts";

function Home() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["latest-posts"],
    queryFn: function () {
      return fetchData(postsUrl) as Promise<Post[]>;
    },
  });

  let latestPosts: Post[] = [];

  if (data) {
    latestPosts = data.slice(-6).reverse();
  }

  return (
    <section className="px-5 py-10 text-left sm:px-8 lg:px-10">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-violet-600">
          Study project
        </p>

        <h1 className="mt-3 text-4xl font-bold text-slate-950 dark:text-white">
          Learn TanStack Query with posts
        </h1>

        <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
          This home page loads a small preview of the latest posts from
          JSONPlaceholder. The full posts page shows more query states like
          loading, fetching, success, and cache freshness.
        </p>

        <Link
          className="mt-6 inline-flex rounded-lg bg-slate-950 px-5 py-3 font-semibold text-white hover:bg-violet-700 dark:bg-white dark:text-slate-950 dark:hover:bg-violet-200"
          to="/posts"
        >
          View all posts
        </Link>
      </div>

      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
          Latest posts
        </h2>

        {!isPending && !isError && (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing {latestPosts.length} posts
          </p>
        )}
      </div>

      {isPending && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="h-44 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800"></div>
          <div className="h-44 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800"></div>
          <div className="h-44 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800"></div>
        </div>
      )}

      {isError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-red-800">
          <p className="font-bold">Could not load latest posts.</p>
          <p className="mt-2">{error.message}</p>
        </div>
      )}

      {!isPending && !isError && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map(function (post) {
            return (
              <article
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                key={post.id}
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold uppercase text-violet-700 dark:bg-violet-950 dark:text-violet-100">
                    Post {post.id}
                  </span>

                  <span className="text-sm text-slate-500">
                    User {post.userId}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                  {post.title}
                </h3>

                <p className="mt-4 line-clamp-3 leading-7 text-slate-600 dark:text-slate-300">
                  {post.body}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Home;
