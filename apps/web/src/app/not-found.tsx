import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-6xl font-extrabold text-brand-500 mb-2">404</h1>
      <h2 className="text-2xl font-bold text-neutral-900 mb-2">Page Not Found</h2>
      <p className="text-neutral-500 text-sm mb-6 max-w-md">
        We could not find the page you were looking for.
      </p>
      <Link
        href="/"
        className="touch-target px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold rounded-lg transition-colors"
      >
        Return to Home
      </Link>
    </div>
  );
}
