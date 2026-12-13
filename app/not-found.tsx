import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-3 text-lg">Page not found</p>
      <Link className="mt-6 underline" href="/">
        Go back home
      </Link>
    </section>
  );
}
