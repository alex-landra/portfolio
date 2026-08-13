export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 text-sm font-medium tracking-widest uppercase text-neutral-400">
        Alex Landra
      </p>
      <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
        New portfolio, coming soon.
      </h1>
      <p className="mt-6 max-w-md text-base text-neutral-500 dark:text-neutral-400">
        I&apos;m rebuilding this site from scratch. In the meantime, feel free
        to reach out.
      </p>
      <a
        href="mailto:hello@alexlandra.com"
        className="mt-10 inline-flex items-center rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-100 dark:hover:text-neutral-900"
      >
        Get in touch
      </a>
    </main>
  );
}
