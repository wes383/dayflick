import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="text-center max-w-md">
        <p className="font-sans text-label-md text-outline uppercase tracking-widest mb-4">
          404
        </p>
        <h1 className="font-sans text-display-lg text-primary mb-4">Not Found</h1>
        <Link
          href="/"
          className="
            inline-flex items-center gap-2
            bg-primary text-on-primary
            font-sans text-label-md uppercase tracking-widest
            px-6 py-3 rounded
            hover:bg-inverse-surface transition-colors
          "
        >
          DayFlick
        </Link>
      </div>
    </div>
  );
}
