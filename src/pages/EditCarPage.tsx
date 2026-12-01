import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FaArrowLeft, FaExclamationCircle } from 'react-icons/fa';
import { Link, useNavigate, useParams } from 'react-router';
import CarForm from '../components/CarForm';
import type { CarFormValues } from '../models/CarFormValues';
import { queryKeys } from '../queries/queryKeys';
import { getCarById, getFeatures, updateCar } from '../services/carService';

export default function EditCarPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const carId = id ?? '';

  const queryClient = useQueryClient();

  const {
    data: car,
    isPending: isCarPending,
    isError: isCarError,
    error: carError
  } = useQuery({
    queryKey: queryKeys.car(carId),
    queryFn: ({ signal }) => getCarById(carId, signal),
    enabled: Boolean(id)
  });

  const {
    data: features = [],
    isPending: areFeaturesPending,
    isError: areFeaturesError,
    error: featuresError
  } = useQuery({
    queryKey: queryKeys.features,
    queryFn: ({ signal }) => getFeatures(signal)
  });

  const updateMutation = useMutation({
    mutationFn: (values: CarFormValues) => updateCar(carId, values),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.cars
      });

      queryClient.invalidateQueries({
        queryKey: queryKeys.car(carId)
      });

      navigate(`/cars/${carId}`);
    }
  });

  function onSubmit(values: CarFormValues) {
    updateMutation.mutate(values);
  }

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

  if (isCarPending) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-slate-900 border-r-transparent mb-4" />
          <p className="text-slate-600 font-medium">Ładowanie samochodu...</p>
        </div>
      </div>
    );
  }

  if (isCarError) {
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
          <p>{carError.message}</p>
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

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        to={`/cars/${carId}`}
        className="mb-6 gap-2 inline-flex items-center text-sm font-semibold text-slate-50 hover:text-slate-300 transition-colors"
      >
        <FaArrowLeft aria-hidden="true" />
        Powrót
      </Link>

      <CarForm
        key={car.id}
        badge="Edycja"
        title={`Edytuj samochód: ${car.brand} ${car.model}`}
        initialCar={car}
        features={features}
        featuresPending={areFeaturesPending}
        featuresError={areFeaturesError ? featuresError.message : null}
        onSubmit={onSubmit}
        submitButtonLabel="Zapisz zmiany"
        isSubmitting={updateMutation.isPending}
        submitError={
          updateMutation.isError ? updateMutation.error.message : null
        }
        cancelTo={`/cars/${carId}`}
      />
    </div>
  );
}
