import { RoleType } from '@experiencestays/types';

export default function HomePage() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-4xl mx-auto">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-600 text-xs font-semibold uppercase tracking-wider mb-6">
        Phase 00 Initialized
      </div>
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 mb-4 font-display">
        Experience Stays
      </h1>
      <p className="text-lg text-neutral-500 max-w-2xl mb-8">
        Multi-Vertical Hospitality, Short-Stay Marketplace & Property Management System.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl text-left">
        {Object.values(RoleType).map((role) => (
          <div
            key={role}
            className="p-3 rounded-lg border border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-700"
          >
            <span className="block text-[10px] text-neutral-400 uppercase tracking-wider">Role</span>
            {role}
          </div>
        ))}
      </div>

      <div className="mt-12 text-xs text-neutral-400">
        Next.js 14.2 App Router • NestJS 10.3 • PostgreSQL 16 • Prisma • Redis 7
      </div>
    </main>
  );
}
