import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FaExclamationCircle } from 'react-icons/fa';
import { Link } from 'react-router';
import { bodyTypeNames, fuelTypeNames, type Car } from '../models/Car';
import type { CarFormValues } from '../models/CarFormValues';
import type { Feature } from '../models/Feature';

interface CarFormProps {
  title: string;
  badge?: string;
  initialCar?: Car;
  features: Feature[];
  featuresPending: boolean;
  featuresError?: string | null;
  onSubmit: (values: CarFormValues) => void;
  submitButtonLabel: string;
  isSubmitting?: boolean;
  submitError?: string | null;
  cancelTo?: string;
}

const inputBaseClass =
  'w-full min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 shadow-sm transition-colors hover:border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 focus-visible:border-slate-900 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400';

/**
 * Shared React Hook Form component for creating and editing cars,
 * including numeric coercion (`valueAsNumber`) and feature selection.
 */
const CarForm = ({
  title,
  badge = 'Pojazd',
  initialCar,
  features,
  featuresPending,
  featuresError,
  onSubmit,
  submitButtonLabel,
  isSubmitting = false,
  submitError,
  cancelTo
}: CarFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<CarFormValues>({
    defaultValues: {
      brand: '',
      model: '',
      doorsNumber: 5,
      luggageCapacity: 400,
      engineCapacity: 1600,
      fuelType: 0,
      productionDate: '',
      averageFuelConsumption: 6.5,
      bodyType: 0,
      featureIds: []
    }
  });

  useEffect(() => {
    if (!initialCar) {
      return;
    }

    reset({
      brand: initialCar.brand,
      model: initialCar.model,
      doorsNumber: initialCar.doorsNumber,
      luggageCapacity: initialCar.luggageCapacity,
      engineCapacity: initialCar.engineCapacity,
      fuelType: initialCar.fuelType,
      productionDate: initialCar.productionDate.substring(0, 10),
      averageFuelConsumption: initialCar.averageFuelConsumption,
      bodyType: initialCar.bodyType,
      featureIds: initialCar.features.map(feature => feature.id)
    });
  }, [initialCar, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-white rounded-2xl shadow-xl shadow-black/20 border border-slate-200 overflow-hidden text-slate-900"
    >
      <div className="relative bg-linear-to-br from-gray-900 via-gray-800 to-gray-900 text-slate-50 p-7 sm:p-9">
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
          {badge}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-3">
          {title}
        </h1>
      </div>

      <div className="p-7 sm:p-9 space-y-6">
        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
          >
            <FaExclamationCircle
              className="mt-0.5 shrink-0 text-rose-600"
              aria-hidden="true"
            />
            <p>{submitError}</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Marka */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="brand"
              className="text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Marka <span className="text-rose-500">*</span>
            </label>
            <input
              id="brand"
              type="text"
              placeholder="np. Toyota, BMW"
              aria-invalid={errors.brand ? 'true' : 'false'}
              className={inputBaseClass}
              {...register('brand', {
                required: 'Marka jest wymagana',
                minLength: {
                  value: 2,
                  message: 'Marka musi mieć co najmniej 2 znaki'
                }
              })}
            />
            {errors.brand && (
              <p className="text-xs font-medium text-rose-600">
                {errors.brand.message}
              </p>
            )}
          </div>

          {/* Model */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="model"
              className="text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Model <span className="text-rose-500">*</span>
            </label>
            <input
              id="model"
              type="text"
              placeholder="np. Corolla, Seria 3"
              aria-invalid={errors.model ? 'true' : 'false'}
              className={inputBaseClass}
              {...register('model', {
                required: 'Model jest wymagany',
                minLength: {
                  value: 1,
                  message: 'Podaj model samochodu'
                }
              })}
            />
            {errors.model && (
              <p className="text-xs font-medium text-rose-600">
                {errors.model.message}
              </p>
            )}
          </div>

          {/* Liczba drzwi */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="doorsNumber"
              className="text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Liczba drzwi <span className="text-rose-500">*</span>
            </label>
            <input
              id="doorsNumber"
              type="number"
              aria-invalid={errors.doorsNumber ? 'true' : 'false'}
              className={inputBaseClass}
              {...register('doorsNumber', {
                valueAsNumber: true,
                required: 'Podaj liczbę drzwi',
                min: {
                  value: 2,
                  message: 'Minimum 2 drzwi'
                },
                max: {
                  value: 5,
                  message: 'Maksimum 5 drzwi'
                }
              })}
            />
            {errors.doorsNumber && (
              <p className="text-xs font-medium text-rose-600">
                {errors.doorsNumber.message}
              </p>
            )}
          </div>

          {/* Pojemność bagażnika */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="luggageCapacity"
              className="text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Pojemność bagażnika [l] <span className="text-rose-500">*</span>
            </label>
            <input
              id="luggageCapacity"
              type="number"
              aria-invalid={errors.luggageCapacity ? 'true' : 'false'}
              className={inputBaseClass}
              {...register('luggageCapacity', {
                valueAsNumber: true,
                required: 'Podaj pojemność bagażnika',
                min: {
                  value: 0,
                  message: 'Wartość nie może być ujemna'
                }
              })}
            />
            {errors.luggageCapacity && (
              <p className="text-xs font-medium text-rose-600">
                {errors.luggageCapacity.message}
              </p>
            )}
          </div>

          {/* Pojemność silnika */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="engineCapacity"
              className="text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Pojemność silnika [cm³] <span className="text-rose-500">*</span>
            </label>
            <input
              id="engineCapacity"
              type="number"
              aria-invalid={errors.engineCapacity ? 'true' : 'false'}
              className={inputBaseClass}
              {...register('engineCapacity', {
                valueAsNumber: true,
                required: 'Podaj pojemność silnika',
                min: {
                  value: 1,
                  message: 'Wartość musi być dodatnia'
                }
              })}
            />
            {errors.engineCapacity && (
              <p className="text-xs font-medium text-rose-600">
                {errors.engineCapacity.message}
              </p>
            )}
          </div>

          {/* Średnie spalanie */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="averageFuelConsumption"
              className="text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Średnie spalanie [l/100 km]{' '}
              <span className="text-rose-500">*</span>
            </label>
            <input
              id="averageFuelConsumption"
              type="number"
              step="0.1"
              aria-invalid={errors.averageFuelConsumption ? 'true' : 'false'}
              className={inputBaseClass}
              {...register('averageFuelConsumption', {
                valueAsNumber: true,
                required: 'Podaj średnie spalanie',
                min: {
                  value: 0.1,
                  message: 'Wartość musi być dodatnia'
                }
              })}
            />
            {errors.averageFuelConsumption && (
              <p className="text-xs font-medium text-rose-600">
                {errors.averageFuelConsumption.message}
              </p>
            )}
          </div>

          {/* Rodzaj paliwa */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="fuelType"
              className="text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Rodzaj paliwa <span className="text-rose-500">*</span>
            </label>
            <select
              id="fuelType"
              className={inputBaseClass}
              {...register('fuelType', {
                valueAsNumber: true
              })}
            >
              {Object.entries(fuelTypeNames).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Typ nadwozia */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="bodyType"
              className="text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Typ nadwozia <span className="text-rose-500">*</span>
            </label>
            <select
              id="bodyType"
              className={inputBaseClass}
              {...register('bodyType', {
                valueAsNumber: true
              })}
            >
              {Object.entries(bodyTypeNames).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Data produkcji */}
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label
              htmlFor="productionDate"
              className="text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Data produkcji <span className="text-rose-500">*</span>
            </label>
            <input
              id="productionDate"
              type="date"
              aria-invalid={errors.productionDate ? 'true' : 'false'}
              className={inputBaseClass}
              {...register('productionDate', {
                required: 'Podaj datę produkcji'
              })}
            />
            {errors.productionDate && (
              <p className="text-xs font-medium text-rose-600">
                {errors.productionDate.message}
              </p>
            )}
          </div>
        </div>

        {/* Wyposażenie */}
        <fieldset className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
          <legend className="px-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700">
            Wyposażenie
          </legend>

          {featuresPending && (
            <p className="text-sm text-slate-500 mt-1">
              Ładowanie wyposażenia...
            </p>
          )}

          {featuresError && (
            <p className="text-sm font-medium text-rose-600 mt-1">
              {featuresError}
            </p>
          )}

          {!featuresPending && !featuresError && features.length === 0 && (
            <p className="text-sm text-slate-500 mt-1">
              Brak dostępnych opcji wyposażenia.
            </p>
          )}

          {!featuresPending && !featuresError && features.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2">
              {features.map(feature => (
                <label
                  key={feature.id}
                  className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 cursor-pointer hover:border-slate-300 transition-colors"
                >
                  <input
                    type="checkbox"
                    value={feature.id}
                    className="h-4 w-4 rounded accent-emerald-600"
                    {...register('featureIds')}
                  />
                  <span>{feature.name}</span>
                </label>
              ))}
            </div>
          )}
        </fieldset>

        {/* Przyciski */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="min-h-11 rounded-xl bg-emerald-400 hover:bg-emerald-300 active:bg-emerald-500 text-gray-950 font-bold text-sm px-6 py-2.5 shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            {isSubmitting ? 'Zapisywanie...' : submitButtonLabel}
          </button>

          {cancelTo && (
            <Link
              to={cancelTo}
              className="min-h-11 inline-flex items-center rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-semibold text-sm px-5 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              Anuluj
            </Link>
          )}
        </div>
      </div>
    </form>
  );
};

export default CarForm;
