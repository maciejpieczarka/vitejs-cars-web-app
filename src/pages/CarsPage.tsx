import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FaExclamationCircle, FaPlus } from 'react-icons/fa';
import { Link } from 'react-router';
import CarCard from '../components/CarCard';
import { queryKeys } from '../queries/queryKeys';
import { deleteCar, getCars } from '../services/carService';
import { useAuthStore } from '../store/useAuthStore';
import { useCarUiStore } from '../store/useCarUiStore';

export default function CarsPage() {
  const queryClient = useQueryClient();

  const {
    data: cars = [],
    isPending,
    isError,
    error
  } = useQuery({
    queryKey: queryKeys.cars,
    queryFn: ({ signal }) => getCars(signal)
  });

  const user = useAuthStore(state => state.user);

  const searchTerm = useCarUiStore(state => state.searchTerm);
  const setSearchTerm = useCarUiStore(state => state.setSearchTerm);
  const showFavoritesOnly = useCarUiStore(state => state.showFavoritesOnly);
  const setShowFavoritesOnly = useCarUiStore(
    state => state.setShowFavoritesOnly
  );
  const favoriteCarIdsByUser = useCarUiStore(
    state => state.favoriteCarIdsByUser
  );
  const removeFavorite = useCarUiStore(state => state.removeFavorite);

  const favoriteCarIds = user ? (favoriteCarIdsByUser[user.id] ?? []) : [];

  const deleteMutation = useMutation({
    mutationFn: deleteCar,
    onSuccess: (_data, deletedCarId) => {
      if (user) {
        removeFavorite(user.id, deletedCarId);
      }
      queryClient.invalidateQueries({
        queryKey: queryKeys.cars
      });
    }
  });

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const visibleCars = cars.filter(car => {
    const matchesSearch =
      car.brand.toLowerCase().includes(normalizedSearch) ||
      car.model.toLowerCase().includes(normalizedSearch);

    const matchesFavorite =
      !showFavoritesOnly || favoriteCarIds.includes(car.id);

    return matchesSearch && matchesFavorite;
  });

  function handleDelete(id: string) {
    const confirmed = window.confirm(
      'Czy na pewno chcesz usunąć ten samochód?'
    );
    if (!confirmed) {
      return;
    }

    deleteMutation.mutate(id);
  }

  if (isPending) {
    return (
      <section className="max-w-5xl mx-auto">
        <div className="rounded-2xl border border-slate-800 bg-gray-900 p-12 text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-emerald-400 border-r-transparent mb-4" />
          <p className="text-slate-300 font-medium">Ładowanie samochodów...</p>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-extrabold mb-4">Samochody</h1>
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-200"
        >
          <FaExclamationCircle
            className="mt-0.5 shrink-0 text-rose-400"
            aria-hidden="true"
          />
          <p>{error.message}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Samochody
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Wyświetlono: {visibleCars.length} z {cars.length}
          </p>
        </div>

        <Link
          to="/cars/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-gray-950 font-bold text-sm py-2.5 px-4 shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          <FaPlus aria-hidden="true" />
          Dodaj samochód
        </Link>
      </div>

      {deleteMutation.isError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-200"
        >
          <FaExclamationCircle
            className="mt-0.5 shrink-0 text-rose-400"
            aria-hidden="true"
          />
          <p>{deleteMutation.error.message}</p>
        </div>
      )}

      <search className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-gray-900/70 p-4">
        <input
          type="search"
          aria-label="Szukaj samochodu po marce lub modelu"
          placeholder="Szukaj po marce lub modelu..."
          className="w-full sm:max-w-md rounded-xl border border-slate-700 bg-gray-950 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 outline-none transition-colors focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
          value={searchTerm}
          onChange={event => setSearchTerm(event.target.value)}
        />

        <label
          htmlFor="favoritesCheckbox"
          className="inline-flex items-center gap-2.5 rounded-xl border border-slate-700 bg-gray-950 px-4 py-2.5 text-sm font-semibold text-slate-200 cursor-pointer hover:border-slate-600 transition-colors"
        >
          <input
            type="checkbox"
            id="favoritesCheckbox"
            checked={showFavoritesOnly}
            onChange={event => setShowFavoritesOnly(event.target.checked)}
            className="h-4 w-4 rounded accent-emerald-400"
          />
          <span>Tylko ulubione</span>
        </label>
      </search>

      {visibleCars.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-gray-900/60 p-10 text-center text-slate-400">
          Brak samochodów spełniających kryteria.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {visibleCars.map(car => (
            <CarCard
              key={car.id}
              car={car}
              onDelete={handleDelete}
              isDeleting={
                deleteMutation.isPending && deleteMutation.variables === car.id
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}
