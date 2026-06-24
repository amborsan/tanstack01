import { useQuery } from "@tanstack/react-query";

import { fetchData } from "../../api/api";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const postsUrl = "https://jsonplaceholder.typicode.com/posts";

export default function Posts() {
  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
    isLoading,
    isFetched,
    isStale,
    isSuccess,
    refetch,
    status,
    fetchStatus,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: function () {
      return fetchData(postsUrl) as Promise<Post[]>;
    },
    staleTime: 30000,
  });

  if (isPending) {
    return (
      <section className="px-5 py-8 text-left sm:px-8 lg:px-10">
        <h1 className="text-3xl font-bold text-slate-950 dark:text-white">
          Posts
        </h1>

        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Loading posts from the API...
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-blue-800">
            <p className="text-sm">isLoading</p>
            <p className="text-xl font-bold">{isLoading ? "true" : "false"}</p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 text-slate-800">
            <p className="text-sm">isFetched</p>
            <p className="text-xl font-bold">{isFetched ? "true" : "false"}</p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 text-slate-800">
            <p className="text-sm">isSuccess</p>
            <p className="text-xl font-bold">{isSuccess ? "true" : "false"}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="h-48 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800"></div>
          <div className="h-48 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800"></div>
          <div className="h-48 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800"></div>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="px-5 py-8 text-left sm:px-8 lg:px-10">
        <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-red-800">
          <h1 className="text-2xl font-bold">Something went wrong</h1>
          <p className="mt-2">{error.message}</p>

          <button
            className="mt-4 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white"
            onClick={function () {
              refetch();
            }}
            type="button"
          >
            Try again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="px-5 py-8 text-left sm:px-8 lg:px-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-violet-600">
            JSONPlaceholder API
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">
            Posts
          </h1>

          <p className="mt-3 text-slate-600 dark:text-slate-300">
            This page uses TanStack Query to load and cache posts.
          </p>
        </div>

        <button
          className="rounded-lg bg-slate-950 px-4 py-2 font-semibold text-white disabled:opacity-50 dark:bg-white dark:text-slate-950"
          disabled={isFetching}
          onClick={function () {
            refetch();
          }}
          type="button"
        >
          {isFetching ? "Refreshing..." : "Refetch posts"}
        </button>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-500">Query status</p>
          <p className="font-bold text-slate-950 dark:text-white">{status}</p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-500">Fetch status</p>
          <p className="font-bold text-slate-950 dark:text-white">
            {fetchStatus}
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-500">Cache state</p>
          <p className="font-bold text-slate-950 dark:text-white">
            {isStale ? "Stale" : "Fresh"}
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-slate-500">Total posts</p>
          <p className="font-bold text-slate-950 dark:text-white">
            {data.length}
          </p>
        </div>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <div
          className={
            isLoading
              ? "rounded-lg border border-blue-200 bg-blue-50 p-4 text-blue-800"
              : "rounded-lg border border-slate-200 bg-white p-4 text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          }
        >
          <p className="text-sm">isLoading</p>
          <p className="text-xl font-bold">{isLoading ? "true" : "false"}</p>
          <p className="mt-2 text-sm">
            True only during the first load, before data exists.
          </p>
        </div>

        <div
          className={
            isFetched
              ? "rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-800"
              : "rounded-lg border border-slate-200 bg-white p-4 text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          }
        >
          <p className="text-sm">isFetched</p>
          <p className="text-xl font-bold">{isFetched ? "true" : "false"}</p>
          <p className="mt-2 text-sm">
            True after the query has finished at least one request.
          </p>
        </div>

        <div
          className={
            isSuccess
              ? "rounded-lg border border-green-200 bg-green-50 p-4 text-green-800"
              : "rounded-lg border border-slate-200 bg-white p-4 text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          }
        >
          <p className="text-sm">isSuccess</p>
          <p className="text-xl font-bold">{isSuccess ? "true" : "false"}</p>
          <p className="mt-2 text-sm">
            True when the request finished successfully and data is available.
          </p>
        </div>
      </div>

      {isFetching && (
        <p className="mb-6 rounded-lg bg-violet-100 p-4 font-medium text-violet-800 dark:bg-violet-950 dark:text-violet-100">
          TanStack Query is fetching data in the background.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.map(function (post) {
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

              <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                {post.title}
              </h2>

              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                {post.body}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
