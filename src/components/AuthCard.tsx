import type { ReactNode } from 'react';
import { FaExclamationCircle } from 'react-icons/fa';

interface AuthCardProps {
  badge: string;
  title: string;
  headingId: string;
  subtitle: string;
  error: string | null;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Shared card layout for authentication pages (login, registration, etc.),
 * matching the dark-header/light-surface visual style used across the app.
 */
const AuthCard = ({
  badge,
  title,
  headingId,
  subtitle,
  error,
  children,
  footer
}: AuthCardProps) => {
  return (
    <section
      aria-labelledby={headingId}
      className="max-w-md mx-auto my-4 sm:my-10"
    >
      <div className="bg-white rounded-2xl shadow-xl shadow-black/25 border border-slate-200 overflow-hidden text-slate-900">
        <div className="relative bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 text-slate-50 px-7 py-7 sm:px-9 sm:py-8">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
            {badge}
          </span>
          <h1
            id={headingId}
            className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-3"
          >
            {title}
          </h1>
          <p className="text-slate-300 text-sm mt-1.5">{subtitle}</p>
        </div>

        <div className="px-7 py-7 sm:px-9 sm:py-8">
          {error && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
            >
              <FaExclamationCircle
                className="mt-0.5 shrink-0 text-rose-600"
                aria-hidden="true"
              />
              <p>
                <span className="sr-only">Błąd: </span>
                {error}
              </p>
            </div>
          )}

          {children}

          {footer && (
            <div className="mt-6 pt-6 border-t border-slate-100 space-y-2.5 text-center text-sm text-slate-600">
              {footer}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AuthCard;
