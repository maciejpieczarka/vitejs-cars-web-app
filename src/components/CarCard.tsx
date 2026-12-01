import { Link } from 'react-router';
import { FaCar, FaRegStar, FaStar } from 'react-icons/fa';
import { bodyTypeNames, fuelTypeNames, type Car } from '../models/Car';
import { useAuthStore } from '../store/useAuthStore';
import { useCarUiStore } from '../store/useCarUiStore';

interface CarCardProps {
  car: Car;
  onDelete: (id: string) => void;
  isDeleting?: boolean;
}

/**
 * Summary card for a single car in the fleet list, with favorite toggle,
 * navigation actions, and admin-only deletion callback.
 */
const CarCard = ({ car, onDelete, isDeleting = false }: CarCardProps) => {
  const user = useAuthStore(state => state.user);
  const isAdmin = user?.roles.includes('Admin') ?? false;
  const favoriteCarIdsByUser = useCarUiStore(
    state => state.favoriteCarIdsByUser
  );
  const toggleFavorite = useCarUiStore(state => state.toggleFavorite);

  const favoriteCarIds = user ? (favoriteCarIdsByUser[user.id] ?? []) : [];
  const isFavorite = favoriteCarIds.includes(car.id);
  const mainPhoto = car.photos?.find(photo => photo.isMain) ?? car.photos?.[0];

  return (
    <article className="w-full rounded-2xl border border-slate-700/80 bg-gray-900/90 p-5 shadow-lg transition-colors hover:border-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4 min-w-0">
        <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-700 bg-gray-800 flex items-center justify-center">
          {mainPhoto ? (
            <img
              src={mainPhoto.url}
              alt={`${car.brand} ${car.model}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <FaCar className="h-6 w-6 text-slate-500" aria-hidden="true" />
          )}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              {car.brand}
            </span>
            <span className="text-xs text-slate-400">
              {bodyTypeNames[car.bodyType] ?? 'Nieznany'} ·{' '}
              {fuelTypeNames[car.fuelType] ?? 'Nieznany'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white truncate">
            {car.model}
          </h2>
          {car.features && car.features.length > 0 && (
            <p className="text-xs text-slate-400 mt-0.5">
              Wyposażenie: {car.features.length} elem.
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <Link
          to={`/cars/${car.id}`}
          className="rounded-xl bg-slate-100 hover:bg-white text-gray-950 font-semibold text-sm py-2 px-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          Szczegóły
        </Link>
        <Link
          to={`/cars/${car.id}/edit`}
          className="rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-600 font-semibold text-sm py-2 px-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          Edytuj
        </Link>
        {isAdmin && (
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => onDelete(car.id)}
            className="rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-semibold text-sm py-2 px-4 transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
          >
            Usuń
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            if (user) {
              toggleFavorite(user.id, car.id);
            }
          }}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'
          }
          className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
            isFavorite
              ? 'border-amber-400/40 bg-amber-400/15 text-amber-300 hover:bg-amber-400/25'
              : 'border-slate-700 bg-gray-800 text-slate-400 hover:text-amber-300 hover:border-slate-600'
          }`}
        >
          {isFavorite ? (
            <FaStar className="h-4 w-4" aria-hidden="true" />
          ) : (
            <FaRegStar className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </article>
  );
};

export default CarCard;
