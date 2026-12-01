import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  FaArrowLeft,
  FaCar,
  FaExclamationCircle,
  FaRegStar,
  FaStar,
  FaTrash
} from 'react-icons/fa';
import { Link, useParams } from 'react-router';
import CarPhotoUpload from '../components/CarPhotoUpload';
import { bodyTypeNames, fuelTypeNames } from '../models/Car';
import { queryKeys } from '../queries/queryKeys';
import { deleteCarPhoto, getCarById } from '../services/carService';
import { useAuthStore } from '../store/useAuthStore';
import { useCarUiStore } from '../store/useCarUiStore';

export default function CarDetailsPage() {
  const { id } = useParams();
  const carId = id ?? '';

  const queryClient = useQueryClient();

  const user = useAuthStore(state => state.user);
  const isAdmin = user?.roles.includes('Admin') ?? false;

  const favoriteCarIdsByUser = useCarUiStore(
    state => state.favoriteCarIdsByUser
  );
  const toggleFavorite = useCarUiStore(state => state.toggleFavorite);
  const favoriteCarIds = user ? (favoriteCarIdsByUser[user.id] ?? []) : [];

  const {
    data: car,
    isPending,
    isError,
    error
  } = useQuery({
    queryKey: queryKeys.car(carId),
    queryFn: ({ signal }) => getCarById(carId, signal),
    enabled: Boolean(id)
  });

  const deletePhotoMutation = useMutation({
    mutationFn: (photoId: string) => deleteCarPhoto(carId, photoId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.car(carId)
      });
    }
  });

  if (!id) {
    return (
      <section className="max-w-4xl mx-auto space-y-4">
        <h1 className="text-2xl font-extrabold text-white">Błąd</h1>
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-200"
        >
          <FaExclamationCircle
            className="mt-0.5 shrink-0 text-rose-400"
            aria-hidden="true"
          />
          <p>Brak identyfikatora samochodu.</p>
        </div>
        <Link
          to="/cars"
          className="inline-flex items-center rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-sm px-4 py-2.5 transition-colors"
        >
          Wróć do listy
        </Link>
      </section>
    );
  }

  if (isPending) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-slate-900 border-r-transparent mb-4" />
          <p className="text-slate-600 font-medium">Ładowanie samochodu...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <section className="max-w-4xl mx-auto space-y-4">
        <h1 className="text-2xl font-extrabold text-white">Błąd</h1>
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
        <Link
          to="/cars"
          className="inline-flex items-center rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-sm px-4 py-2.5 transition-colors"
        >
          Wróć do listy
        </Link>
      </section>
    );
  }

  if (!car) {
    return (
      <section className="max-w-4xl mx-auto space-y-4">
        <h1 className="text-2xl font-extrabold text-white">
          Nie znaleziono samochodu
        </h1>
        <Link
          to="/cars"
          className="inline-flex items-center rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-sm px-4 py-2.5 transition-colors"
        >
          Wróć do listy
        </Link>
      </section>
    );
  }

  const isFavorite = favoriteCarIds.includes(car.id);
  const mainPhoto = car.photos.find(photo => photo.isMain) ?? car.photos[0];

  function handleDeletePhoto(photoId: string) {
    const confirmed = window.confirm('Czy na pewno chcesz usunąć to zdjęcie?');
    if (!confirmed) {
      return;
    }

    deletePhotoMutation.mutate(photoId);
  }

  const specs = [
    { label: 'Marka', value: car.brand },
    { label: 'Model', value: car.model },
    { label: 'Liczba drzwi', value: car.doorsNumber },
    { label: 'Pojemność bagażnika', value: `${car.luggageCapacity} l` },
    { label: 'Pojemność silnika', value: `${car.engineCapacity} cm³` },
    {
      label: 'Rodzaj paliwa',
      value: fuelTypeNames[car.fuelType] ?? 'Nieznany'
    },
    { label: 'Data produkcji', value: car.productionDate.substring(0, 10) },
    {
      label: 'Średnie spalanie',
      value: `${car.averageFuelConsumption} l/100 km`
    },
    { label: 'Typ nadwozia', value: bodyTypeNames[car.bodyType] ?? 'Nieznany' }
  ];

  return (
    <section className="max-w-4xl mx-auto space-y-6">
      <Link
        to="/cars"
        className="gap-2 inline-flex items-center text-sm font-semibold text-slate-50 hover:text-slate-300 transition-colors"
      >
        <FaArrowLeft aria-hidden="true" />
        Wróć do listy
      </Link>

      {/* Tytuł + Ulubiony */}
      <div className="bg-white rounded-2xl shadow-xl shadow-black/20 border border-slate-200 overflow-hidden text-slate-900">
        <div className="relative bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 text-slate-50 p-7 sm:p-9 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
              {car.brand}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3">
              {car.brand} {car.model}
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              ID pojazdu: #{car.id}
            </p>
          </div>

          {user && (
            <button
              type="button"
              onClick={() => toggleFavorite(user.id, car.id)}
              aria-pressed={isFavorite}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                isFavorite
                  ? 'bg-amber-400 text-gray-950 hover:bg-amber-300'
                  : 'border border-amber-400/50 bg-amber-400/10 text-amber-300 hover:bg-amber-400/20'
              }`}
            >
              {isFavorite ? (
                <FaStar className="h-4 w-4" aria-hidden="true" />
              ) : (
                <FaRegStar className="h-4 w-4" aria-hidden="true" />
              )}
              {isFavorite ? 'Ulubiony' : 'Dodaj do ulubionych'}
            </button>
          )}
        </div>

        {/* Główne zdjęcie */}
        <div className="p-6 sm:p-8 border-b border-slate-100">
          {mainPhoto ? (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <img
                src={mainPhoto.url}
                alt={`${car.brand} ${car.model}`}
                className="w-full max-h-[420px] object-cover"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-500">
              <FaCar className="h-8 w-8 text-slate-400" aria-hidden="true" />
              <span className="text-sm font-medium">Brak zdjęcia</span>
            </div>
          )}
        </div>

        {/* Dane samochodu */}
        <div className="p-6 sm:p-8 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 mb-5">
            Dane samochodu
          </h2>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {specs.map(item => (
              <div
                key={item.label}
                className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between"
              >
                <dt className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  {item.label}
                </dt>
                <dd className="text-base font-semibold text-slate-900 mt-1">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Wyposażenie */}
        <div className="p-6 sm:p-8 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Wyposażenie</h2>

          {car.features.length === 0 ? (
            <p className="text-sm text-slate-500">
              Brak przypisanego wyposażenia.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {car.features.map(feature => (
                <span
                  key={feature.id}
                  className="inline-flex items-center rounded-full bg-slate-100 border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-800"
                >
                  {feature.name}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Galeria zdjęć */}
        <div className="p-6 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Galeria zdjęć
          </h2>

          {deletePhotoMutation.isError && (
            <div
              role="alert"
              className="mb-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
            >
              <FaExclamationCircle
                className="shrink-0 text-rose-600"
                aria-hidden="true"
              />
              <span>{deletePhotoMutation.error.message}</span>
            </div>
          )}

          {car.photos.length === 0 ? (
            <p className="text-sm text-slate-500">Brak zdjęć samochodu.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {car.photos.map(photo => (
                <div
                  key={photo.id}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-xs"
                >
                  <img
                    src={photo.url}
                    alt={`Zdjęcie ${car.brand} ${car.model}`}
                    className="h-36 w-full object-cover"
                  />
                  {(photo.isMain || isAdmin) && (
                    <div className="p-2.5 flex flex-col gap-2 mt-auto">
                      {photo.isMain && (
                        <span className="inline-flex w-fit items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                          Główne
                        </span>
                      )}
                      {isAdmin && (
                        <button
                          type="button"
                          disabled={deletePhotoMutation.isPending}
                          onClick={() => handleDeletePhoto(photo.id)}
                          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-white font-semibold text-xs py-1.5 px-3 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          <FaTrash className="h-3 w-3" aria-hidden="true" />
                          Usuń
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Upload nowego zdjęcia */}
      <CarPhotoUpload carId={car.id} />

      {/* Akcje */}
      <div className="flex flex-wrap gap-3">
        <Link
          to={`/cars/${car.id}/edit`}
          className="min-h-11 inline-flex items-center rounded-xl bg-emerald-400 hover:bg-emerald-300 text-gray-950 font-bold text-sm px-5 py-2.5 shadow-sm transition-colors"
        >
          Edytuj
        </Link>
        <Link
          to="/cars"
          className="min-h-11 inline-flex items-center rounded-xl border border-slate-700 bg-gray-900 hover:bg-gray-800 text-slate-100 font-semibold text-sm px-5 py-2.5 transition-colors"
        >
          Wróć do listy
        </Link>
      </div>
    </section>
  );
}
