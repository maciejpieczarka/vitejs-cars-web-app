import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FaArrowLeft } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router';
import CarForm from '../components/CarForm';
import type { CarFormValues } from '../models/CarFormValues';
import { queryKeys } from '../queries/queryKeys';
import { createCar, getFeatures } from '../services/carService';

export default function CreateCarPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: features = [],
    isPending: featuresPending,
    isError: featuresIsError,
    error: featuresError
  } = useQuery({
    queryKey: queryKeys.features,
    queryFn: ({ signal }) => getFeatures(signal)
  });

  const createMutation = useMutation({
    mutationFn: createCar,
    onSuccess: createdCar => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.cars
      });

      navigate(`/cars/${createdCar.id}`);
    }
  });

  function onSubmit(values: CarFormValues) {
    createMutation.mutate(values);
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        to="/cars"
        className="mb-6 gap-2 inline-flex items-center text-sm font-semibold text-slate-50 hover:text-slate-300 transition-colors"
      >
        <FaArrowLeft aria-hidden="true" />
        Wróć do listy
      </Link>

      <CarForm
        badge="Nowy pojazd"
        title="Dodaj samochód"
        features={features}
        featuresPending={featuresPending}
        featuresError={featuresIsError ? featuresError.message : null}
        onSubmit={onSubmit}
        submitButtonLabel="Dodaj samochód"
        isSubmitting={createMutation.isPending}
        submitError={
          createMutation.isError ? createMutation.error.message : null
        }
        cancelTo="/cars"
      />
    </div>
  );
}
