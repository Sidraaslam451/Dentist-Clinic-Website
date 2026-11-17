import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-paper px-6 text-center text-ink">
      <h1 className="text-4xl font-semibold">Page not found</h1>
      <p className="text-muted">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="rounded-full bg-brand px-6 py-3 font-semibold text-white"
      >
        Back to home
      </Link>
    </main>
  );
}